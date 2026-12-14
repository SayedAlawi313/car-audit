# Hilt Multibindings Missing intoSet Annotation
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Hilt Multibindings Missing intoSet]**: Declaring set multibindings in Hilt @Module without @IntoSet or @ElementsIntoSet annotations causes empty collection injection at runtime. -> Annotate all multibinding provider methods with @IntoSet or @ElementsIntoSet.
- **Source Context:** Hilt multibindings injection
- **Evidence:** Runtime exception and validation trace for android-hilt-multibindings-missing-into-set
