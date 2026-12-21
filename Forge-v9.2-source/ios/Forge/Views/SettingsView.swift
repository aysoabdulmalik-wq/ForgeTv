import SwiftUI

struct SettingsView: View {
    @EnvironmentObject private var store: Store
    @State private var confirmSignOut = false

    var body: some View {
        NavigationStack {
            Form {
                Section("Provider") {
                    LabeledContent("Server", value: store.config.base)
                    LabeledContent("Username", value: store.config.username)
                }
                Section {
                    Button("Refresh library") {
                        Task { await store.loadCatalog() }
                    }
                }
                Section("About") {
                    LabeledContent("Version", value: "9.2")
                    Text("Forge for iOS plays your Xtream library with the native Apple player. If the built-in player cannot decode a stream (for example some MKV files), use the external player button to open it in Infuse or VLC.")
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
                Section {
                    Button("Sign out", role: .destructive) {
                        confirmSignOut = true
                    }
                }
            }
            .navigationTitle("Settings")
            .confirmationDialog("Remove the saved account from this device?", isPresented: $confirmSignOut) {
                Button("Sign out", role: .destructive) { store.signOut() }
            }
        }
    }
}
