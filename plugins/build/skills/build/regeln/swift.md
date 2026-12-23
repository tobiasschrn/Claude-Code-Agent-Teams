# Stack: Swift (macOS, iOS, SwiftUI)

- SwiftUI als Standard, AppKit/UIKit nur, wo SwiftUI nicht reicht (z. B. Fenster ohne Rahmen, Notch, Menüleiste).
- Swift Concurrency (`async/await`, `@MainActor` für UI), keine verschachtelten Callbacks. Beobachtbare Modelle mit
  `@Observable` (ab iOS 17/macOS 14), sonst `ObservableObject`.
- Zielversion und Xcode-Version im Projekt prüfen, Doku dieser Version nutzen.
- Bauen mit `xcodebuild` (Schema und Ziel aus dem Projekt) bzw. `swift build` bei Paketen; Tests mit `xcodebuild test`
  bzw. `swift test`. Fehlerausgabe vollständig lesen.
- Apps wirklich starten und ansehen: iOS im Simulator, macOS-App lokal; Screenshot machen.
- Berechtigungen (Mikrofon, Bildschirm, Dateien) im `Info.plist` mit verständlichem Text; Entitlements nur so weit nötig.
- Human Interface Guidelines: Systemschrift, Dynamic Type, Dunkelmodus, Bedienhilfen (VoiceOver-Labels).
- Signieren, Notarisieren und Veröffentlichen nur mit ausdrücklichem Ja.
