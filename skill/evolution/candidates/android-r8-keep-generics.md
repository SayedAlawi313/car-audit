# R8 ProGuard Stripping Generic Type Signatures
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[R8 Generic Signature Stripping]**: R8 shrinking removes generic type signatures required by Gson or Moshi reflection, causing runtime NoSuchMethodException. -> Add -keepattributes Signature and -keepattributes *Annotation* rules in consumer proguard-rules.pro.
- **Source Context:** R8 ProGuard generic signatures
- **Evidence:** Runtime exception and validation trace for android-r8-keep-generics
