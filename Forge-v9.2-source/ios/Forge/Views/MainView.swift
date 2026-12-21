import SwiftUI

struct MainView: View {
    @EnvironmentObject private var store: Store

    var body: some View {
        TabView {
            LiveTab()
                .tabItem { Label("Live", systemImage: "dot.radiowaves.left.and.right") }
            SeriesTab()
                .tabItem { Label("Series", systemImage: "rectangle.stack") }
            MoviesTab()
                .tabItem { Label("Movies", systemImage: "film") }
            SettingsView()
                .tabItem { Label("Settings", systemImage: "gearshape") }
        }
        .tint(Color.accentColor)
        .task {
            if !store.catalogLoaded && !store.loading {
                await store.loadCatalog()
            }
        }
        .fullScreenCover(item: $store.playable) { item in
            PlayerSheet(playable: item)
        }
    }
}
