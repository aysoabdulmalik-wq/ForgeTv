import SwiftUI

struct StatusMessage: View {
    @EnvironmentObject private var store: Store

    var body: some View {
        VStack(spacing: 12) {
            if store.loading {
                ProgressView()
            } else if let error = store.error {
                Image(systemName: "wifi.exclamationmark")
                    .font(.largeTitle)
                    .foregroundStyle(.secondary)
                Text(error)
                    .font(.footnote)
                    .multilineTextAlignment(.center)
                    .foregroundStyle(.secondary)
                Button("Retry") {
                    Task { await store.loadCatalog() }
                }
                .buttonStyle(.bordered)
            } else {
                Image(systemName: "tray")
                    .font(.largeTitle)
                    .foregroundStyle(.secondary)
                Text("Nothing here yet")
                    .font(.footnote)
                    .foregroundStyle(.secondary)
            }
        }
        .padding(30)
        .frame(maxWidth: .infinity)
    }
}

struct PosterCard: View {
    let title: String
    let url: URL?

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            AsyncImage(url: url) { image in
                image
                    .resizable()
                    .aspectRatio(contentMode: .fill)
            } placeholder: {
                ZStack {
                    Color.secondary.opacity(0.18)
                    Image(systemName: "film")
                        .foregroundStyle(.secondary)
                }
            }
            .frame(width: 108, height: 160)
            .clipShape(RoundedRectangle(cornerRadius: 10))
            Text(title)
                .font(.caption)
                .lineLimit(2)
                .frame(width: 108, alignment: .leading)
        }
    }
}

struct LiveTab: View {
    @EnvironmentObject private var store: Store
    @State private var query = ""

    private var channels: [LiveChannel] {
        guard !query.isEmpty else { return store.live }
        return store.live.filter { $0.title.localizedCaseInsensitiveContains(query) }
    }

    var body: some View {
        NavigationStack {
            Group {
                if store.live.isEmpty {
                    ScrollView { StatusMessage() }
                } else {
                    List(channels) { channel in
                        Button {
                            store.playLive(channel)
                        } label: {
                            HStack(spacing: 12) {
                                AsyncImage(url: channel.iconURL) { image in
                                    image.resizable().aspectRatio(contentMode: .fill)
                                } placeholder: {
                                    ZStack {
                                        Color.secondary.opacity(0.18)
                                        Image(systemName: "tv")
                                    }
                                }
                                .frame(width: 44, height: 44)
                                .clipShape(RoundedRectangle(cornerRadius: 8))
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(channel.title)
                                        .lineLimit(1)
                                        .foregroundStyle(.primary)
                                    Text("Live")
                                        .font(.caption)
                                        .foregroundStyle(.secondary)
                                }
                                Spacer()
                                Image(systemName: "play.circle.fill")
                                    .font(.title3)
                            }
                        }
                    }
                    .listStyle(.plain)
                }
            }
            .navigationTitle("Live TV")
            .searchable(text: $query, prompt: "Search channels")
        }
    }
}

struct SeriesTab: View {
    @EnvironmentObject private var store: Store
    @State private var query = ""

    private var items: [Series] {
        guard !query.isEmpty else { return store.series }
        return store.series.filter { $0.title.localizedCaseInsensitiveContains(query) }
    }

    var body: some View {
        NavigationStack {
            Group {
                if store.series.isEmpty {
                    ScrollView { StatusMessage() }
                } else {
                    ScrollView {
                        LazyVGrid(columns: [GridItem(.adaptive(minimum: 108), spacing: 14)], spacing: 18) {
                            ForEach(items) { item in
                                NavigationLink(value: item) {
                                    PosterCard(title: item.title, url: item.coverURL)
                                }
                                .buttonStyle(.plain)
                            }
                        }
                        .padding()
                    }
                }
            }
            .navigationTitle("Series")
            .searchable(text: $query, prompt: "Search series")
            .navigationDestination(for: Series.self) { item in
                SeriesDetailView(series: item)
            }
        }
    }
}

struct MoviesTab: View {
    @EnvironmentObject private var store: Store
    @State private var query = ""

    private var items: [Movie] {
        guard !query.isEmpty else { return store.movies }
        return store.movies.filter { $0.title.localizedCaseInsensitiveContains(query) }
    }

    var body: some View {
        NavigationStack {
            Group {
                if store.movies.isEmpty {
                    ScrollView { StatusMessage() }
                } else {
                    ScrollView {
                        LazyVGrid(columns: [GridItem(.adaptive(minimum: 108), spacing: 14)], spacing: 18) {
                            ForEach(items) { item in
                                NavigationLink(value: item) {
                                    PosterCard(title: item.title, url: item.posterURL)
                                }
                                .buttonStyle(.plain)
                            }
                        }
                        .padding()
                    }
                }
            }
            .navigationTitle("Movies")
            .searchable(text: $query, prompt: "Search movies")
            .navigationDestination(for: Movie.self) { item in
                MovieDetailView(movie: item)
            }
        }
    }
}
