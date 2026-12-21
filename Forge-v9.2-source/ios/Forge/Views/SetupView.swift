import SwiftUI

struct SetupView: View {
    @EnvironmentObject private var store: Store
    @State private var base = ""
    @State private var username = ""
    @State private var password = ""
    @State private var submitting = false

    var body: some View {
        NavigationStack {
            Form {
                Section("Provider") {
                    TextField("http://example.com:8080", text: $base)
                        .keyboardType(.URL)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                    TextField("Username", text: $username)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                    SecureField("Password", text: $password)
                }
                if let error = store.error {
                    Section {
                        Text(error)
                            .font(.footnote)
                            .foregroundStyle(.red)
                    }
                }
                Section {
                    Button {
                        Task {
                            submitting = true
                            _ = await store.connect(base: base, username: username, password: password)
                            submitting = false
                        }
                    } label: {
                        HStack {
                            Spacer()
                            if submitting {
                                ProgressView().padding(.trailing, 6)
                            }
                            Text(submitting ? "Connecting…" : "Connect")
                            Spacer()
                        }
                    }
                    .disabled(base.isEmpty || username.isEmpty || password.isEmpty || submitting)
                } footer: {
                    Text("Your account stays on this device. Forge never sends it anywhere except your own provider.")
                }
            }
            .navigationTitle("Forge")
            .onAppear {
                base = store.config.base
                username = store.config.username
                password = store.config.password
            }
        }
    }
}
