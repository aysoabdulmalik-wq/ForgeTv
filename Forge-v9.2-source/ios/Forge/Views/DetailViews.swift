import SwiftUI

struct SeriesDetailView: View {
    @EnvironmentObject private var store: Store
    let series: Series
    @State private var info: SeriesInfo?
    @State private var season = ""
    @State private var loading = true

    private var seasons: [String] {
        ((info?.episodes?.keys).map { Array($0) } ?? []).sorted { (Int($0) ?? 0) < (Int($1) ?? 0) }
    }

    private var episodes: [Episode] {
        info?.episodes?[season] ?? []
    }

    var body: some View {
        List {
            Section {
                HStack(alignment: .top, spacing: 14) {
                    AsyncImage(url: series.coverURL) { image in
                        image.resizable().aspectRatio(contentMode: .fill)
                    } placeholder: {
                        ZStack {
                            Color.secondary.opacity(0.18)
                            Image(systemName: "rectangle.stack")
                        }
                    }
                    .frame(width: 96, height: 144)
                    .clipShape(RoundedRectangle(cornerRadius: 10))
                    VStack(alignment: .leading, spacing: 6) {
                        Text(series.title).font(.headline)
                        if let genre = info?.info?.genre ?? series.genre, !genre.isEmpty {
                            Text(genre).font(.caption).foregroundStyle(.secondary)
                        }
                        if let plot = info?.info?.plot ?? series.plot, !plot.isEmpty {
                            Text(plot).font(.caption).foregroundStyle(.secondary).lineLimit(8)
                        }
                    }
                }
                .padding(.vertical, 4)
            }
            if loading {
                Section {
                    ProgressView().frame(maxWidth: .infinity)
                }
            } else if seasons.isEmpty {
                Section {
                    Text("No episodes found").font(.footnote).foregroundStyle(.secondary)
                }
            } else {
                Section {
                    Picker("Season", selection: $season) {
                        ForEach(seasons, id: \.self) { value in
                            Text("Season \(value)").tag(value)
                        }
                    }
                    .pickerStyle(.menu)
                }
                Section("Episodes") {
                    ForEach(episodes) { episode in
                        Button {
                            store.playEpisode(episode, seriesTitle: series.title)
                        } label: {
                            HStack(alignment: .top, spacing: 10) {
                                VStack(alignment: .leading, spacing: 3) {
                                    Text(episode.label).lineLimit(1)
                                    if let plot = episode.info?.plot, !plot.isEmpty {
                                        Text(plot).font(.caption).foregroundStyle(.secondary).lineLimit(2)
                                    }
                                }
                                Spacer()
                                Image(systemName: "play.circle.fill").font(.title3)
                            }
                        }
                    }
                }
            }
        }
        .navigationTitle(series.title)
        .navigationBarTitleDisplayMode(.inline)
        .task {
            info = try? await store.client.seriesInfo(series.id)
            if let first = seasons.first { season = first }
            loading = false
        }
    }
}

struct MovieDetailView: View {
    @EnvironmentObject private var store: Store
    let movie: Movie
    @State private var detail: MovieDetail?

    private var info: MovieInfo? { detail?.info }
    private var plot: String {
        (info?.plot ?? movie.plot ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                AsyncImage(url: movie.posterURL) { image in
                    image.resizable().aspectRatio(contentMode: .fill)
                } placeholder: {
                    ZStack {
                        Color.secondary.opacity(0.18)
                        Image(systemName: "film")
                    }
                }
                .frame(maxWidth: .infinity)
                .frame(height: 300)
                .clipped()

                VStack(alignment: .leading, spacing: 10) {
                    Text(movie.title).font(.title2.bold())
                    HStack(spacing: 12) {
                        if let genre = info?.genre ?? movie.genre, !genre.isEmpty {
                            Text(genre)
                        }
                        if let rating = info?.rating?.text ?? movie.rating?.text, !rating.isEmpty, rating != "0" {
                            Label(rating, systemImage: "star.fill")
                        }
                    }
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    if !plot.isEmpty {
                        Text(plot).font(.callout)
                    }
                    Button {
                        store.playMovie(movie, fileExtension: detail?.movie_data?.container_extension)
                    } label: {
                        Label("Play", systemImage: "play.fill")
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 6)
                    }
                    .buttonStyle(.borderedProminent)
                }
                .padding(.horizontal)
            }
            .padding(.bottom, 24)
        }
        .navigationTitle(movie.title)
        .navigationBarTitleDisplayMode(.inline)
        .task { detail = try? await store.client.movieInfo(movie.id) }
    }
}
