import Foundation

enum XtreamError: LocalizedError {
    case invalidURL
    case http(Int)
    case decode
    case auth

    var errorDescription: String? {
        switch self {
        case .invalidURL:
            return "The provider URL is not valid."
        case .http(let code):
            return "The provider returned HTTP \(code)."
        case .decode:
            return "The provider sent an unexpected response."
        case .auth:
            return "Check the provider URL, username and password."
        }
    }
}

struct XtreamClient {
    let config: ProviderConfig

    var base: String {
        var text = config.base.trimmingCharacters(in: .whitespacesAndNewlines)
        while text.hasSuffix("/") { text.removeLast() }
        let lower = text.lowercased()
        if !lower.hasPrefix("http://") && !lower.hasPrefix("https://") {
            text = "http://" + text
        }
        return text
    }

    private var pathAllowed: CharacterSet {
        var set = CharacterSet.urlPathAllowed
        set.remove(charactersIn: "/?#")
        return set
    }

    private func encode(_ value: String) -> String {
        value.addingPercentEncoding(withAllowedCharacters: pathAllowed) ?? value
    }

    private func apiURL(action: String? = nil, extra: [URLQueryItem] = []) -> URL? {
        var components = URLComponents(string: base + "/player_api.php")
        var items = [
            URLQueryItem(name: "username", value: config.username),
            URLQueryItem(name: "password", value: config.password),
        ]
        if let action {
            items.append(URLQueryItem(name: "action", value: action))
        }
        items.append(contentsOf: extra)
        components?.queryItems = items
        return components?.url
    }

    private func fetch(_ url: URL) async throws -> Data {
        let (data, response) = try await URLSession.shared.data(from: url)
        if let http = response as? HTTPURLResponse, http.statusCode >= 400 {
            throw XtreamError.http(http.statusCode)
        }
        return data
    }

    private func get<T: Decodable>(_ action: String, extra: [URLQueryItem] = []) async throws -> T {
        guard let url = apiURL(action: action, extra: extra) else { throw XtreamError.invalidURL }
        let data = try await fetch(url)
        do {
            return try JSONDecoder().decode(T.self, from: data)
        } catch {
            throw XtreamError.decode
        }
    }

    func login() async throws -> LoginUser {
        guard let url = apiURL() else { throw XtreamError.invalidURL }
        let data = try await fetch(url)
        guard let response = try? JSONDecoder().decode(LoginResponse.self, from: data),
              let user = response.user_info else {
            throw XtreamError.decode
        }
        let auth = user.auth?.intValue ?? 0
        if auth <= 0 || (user.status ?? "").lowercased() == "banned" {
            throw XtreamError.auth
        }
        return user
    }

    func liveStreams() async throws -> [LiveChannel] {
        try await get("get_live_streams")
    }

    func seriesList() async throws -> [Series] {
        try await get("get_series")
    }

    func movies() async throws -> [Movie] {
        try await get("get_vod_streams")
    }

    func seriesInfo(_ seriesID: String) async throws -> SeriesInfo {
        try await get("get_series_info", extra: [URLQueryItem(name: "series_id", value: seriesID)])
    }

    func movieInfo(_ vodID: String) async throws -> MovieDetail {
        try await get("get_vod_info", extra: [URLQueryItem(name: "vod_id", value: vodID)])
    }

    func liveURL(_ channel: LiveChannel) -> URL? {
        URL(string: "\(base)/live/\(encode(config.username))/\(encode(config.password))/\(channel.stream_id?.text ?? "").m3u8")
    }

    func movieURL(_ movie: Movie, fileExtension ext: String? = nil) -> URL? {
        let suffix = ext ?? movie.container_extension ?? "mp4"
        return URL(string: "\(base)/movie/\(encode(config.username))/\(encode(config.password))/\(movie.stream_id?.text ?? "").\(suffix)")
    }

    func episodeURL(_ episode: Episode) -> URL? {
        let suffix = episode.container_extension ?? "mkv"
        return URL(string: "\(base)/series/\(encode(config.username))/\(encode(config.password))/\(episode.episodeId?.text ?? "").\(suffix)")
    }
}
