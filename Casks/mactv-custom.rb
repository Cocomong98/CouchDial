cask "mactv-custom" do
  version "0.5.1"
  sha256 "df94ae319338a04f14cc27f7dd3eef3ad24d1179c58d575df48bcf7bb067fcc9"

  url "https://github.com/Cocomong98/CouchDial/releases/download/v#{version}/CouchDial-#{version}.dmg"
  name "CouchDial"
  desc "MacBook streaming app with an iPhone remote"
  homepage "https://github.com/Cocomong98/CouchDial"

  depends_on macos: :sonoma

  app "MacTV Custom.app"

  uninstall quit: "local.couch.tv.custom"
end
