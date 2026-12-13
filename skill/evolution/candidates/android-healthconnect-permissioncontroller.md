# Health Connect Permission Request via PermissionController Contract

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Health Connect Permission Request via PermissionController Contract]**: Attempting to request Health Connect permissions with standard `ActivityResultContracts.RequestMultiplePermissions` fails because Health Connect uses its own permission UI -> Query `healthConnectClient.permissionController.getGrantedPermissions()` in a coroutine and launch `PermissionController.createRequestPermissionResultContract()` synchronously from a user action.
- **Source Context:** Generic Android Health Connect PermissionController audit
- **Evidence:** Requesting Health Connect permissions with `RequestMultiplePermissions` fails without `PermissionController.createRequestPermissionResultContract()`
