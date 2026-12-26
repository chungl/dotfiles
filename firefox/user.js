// Firefox prefs: symlinked into each profile by setup/firefox.
// Reapplied at every launch, so changes made in Firefox to these don't stick.

// Let Ctrl+. (Cmd+. via keyd) reach 1Password instead of the GTK emoji picker.
user_pref("widget.gtk.native-emoji-dialog", false);

// Blank home page and new tabs, instead of the news feed.
user_pref("browser.startup.homepage", "about:blank");
user_pref("browser.newtabpage.enabled", false);

// Remove the built-in VPN button from the toolbar (turns the feature off).
user_pref("browser.ipProtection.enabled", false);
