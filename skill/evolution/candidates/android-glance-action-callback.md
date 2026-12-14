# Glance actionRunCallback
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Glance ActionCallback]**: Callbacks crash if ActionCallback class isn't registered -> Extend ActionCallback and keep it public for reflection
- **Source Context:** Generic Android Compose Glance AppWidget
- **Evidence:** java.lang.ClassNotFoundException: com.example.widget.UpdateActionCallback
