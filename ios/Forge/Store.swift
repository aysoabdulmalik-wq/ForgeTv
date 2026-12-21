import Foundation

struct Playable: Identifiable {
    let id = UUID()
    let url: URL
    let title: String
}

@MainActor
final class Store: ObservableObject {
    @Published var config: ProviderConfig
    @Published var live: [LiveChannel] = []
    @Published var series: [Series] = []
    @Published var movies: [Movie] = []
    @Published var loading = false
    @Published var error: String?
    @Published var playable: Playable?
    @Published var catalogLoaded = false

    private let defaults = UserDefaults.standard

    var client: XtreamClient { XtreamClient(config: config) }
    var hasAccount: Bool { config.configured }

    init() {
        let base = UserDefaults.standard.string(forKey: "forge.base") ?? ""
        let username = UserDefaults.standard.string(forKey: "forge.username") ?? ""
        let password = Keychain.load(account: "password") ?? ""
        config = ProviderConfig(base: base, username: username, password: password)
    }

    func connect(base: String, username: String, password: String) async -> Bool {
        loading = true
        error = nil
        defer { loading = false }
        let trial = ProviderConfig(base: base, username: username, password: password)
        do {
            _ = try await XtreamClient(config: trial).login()
            config = trial
            defaults.set(config.base, forKey: "forge.base")
            defaults.set(config.username, forKey: "forge.username")
            Keychain.save(config.password, account: "password")
            await loadCatalog()
            return true
        } catch {
            self.error = (error as? LocalizedError)?.errorDescription ?? error.localizedDescription
            return false
        }
    }

    func loadCatalog() async {
        guard hasAccount else { return }
        loading = true
        error = nil
        let client = self.client
        do {
            async let liveTask = client.liveStreams()
            async let seriesTask = client.seriesList()
            async let moviesTask = client.movies()
            live = (try await liveTask).sorted { ($0.num?.intValue ?? 0) < ($1.num?.intValue ?? 0) }
            series = try await seriesTask
            movies = try await moviesTask
            catalogLoaded = true
        } catch {
            self.error = (error as? LocalizedError)?.errorDescription ?? error.localizedDescription
        }
        loading = false
    }

    func signOut() {
        Keychain.delete(account: "password")
        defaults.removeObject(forKey: "forge.base")
        defaults.removeObject(forKey: "forge.username")
        config = ProviderConfig(base: "", username: "", password: "")
        live = []
        series = []
        movies = []
        catalogLoaded = false
        playable = nil
    }

    func playLive(_ channel: LiveChannel) {
        guard let url = client.liveURL(channel) else { return }
        playable = Playable(url: url, title: channel.title)
    }

    func playMovie(_ movie: Movie, fileExtension: String? = nil) {
        guard let url = client.movieURL(movie, fileExtension: fileExtension) else { return }
        playable = Playable(url: url, title: movie.title)
    }

    func playEpisode(_ episode: Episode, seriesTitle: String) {
        guard let url = client.episodeURL(episode) else { return }
        playable = Playable(url: url, title: "\(seriesTitle) · \(episode.label)")
    }
}
