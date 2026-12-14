# Glance actionRunCallback
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Glance ActionCallback]**: Callbacks crash if ActionCallback class isn't registered -> Extend ActionCallback and keep it public for reflection
- **Source Context:** Generic Android Compose Glance AppWidget
- **Evidence:** java.lang.ClassNotFoundException: com.example.widget.UpdateActionCallback
