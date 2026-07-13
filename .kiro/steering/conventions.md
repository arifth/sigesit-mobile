---
inclusion: always
---

# Code Conventions

## State Management

### New Features (Use This)

All new API integrations MUST use RTK Query:

- Define endpoints in `src/store/useCase/{feature}/{featureName}Service.js`
- Use `createApi` + `injectEndpoints` pattern
- `builder.query` for GET requests, `builder.mutation` for POST/PUT/DELETE
- Export auto-generated hooks: `useXxxQuery`, `useXxxMutation`
- Derive state in slices via `extraReducers` + `addMatcher` on RTK Query matchers

### Legacy (Do Not Extend)

Existing code uses Redux Thunk — do NOT add new actions/reducers in this pattern:

- Actions: `src/store/actions/{role}/{feature}.js`
- Reducers: `src/store/reducers/{role}/{feature}Reducers/index.js`
- Types: `types.js` alongside actions
- Direct axios in components — avoid; migrate to RTK Query when touching these files

## API Calls

- Base URL: always from `APP_ENV` env var — never hardcode
- Auth: `Authorization: Bearer {token}` header on all authenticated requests
- Token source: `await AsyncStorage.getItem('user_token')`
- Required header: `Accept: 'application/json'`
- Error display: `Alert.alert('Peringatan', err.response.data.message)` — never swallow errors silently

## Navigation

- Route registry: `src/navigation/MainStackNavigation.jsx` — add all new screens here
- Forward: `navigation.navigate('ScreenName')`
- Back: `navigation.goBack()`
- Reset stack (logout, auth flows): `navigation.reset({ index: 0, routes: [{ name: 'Screen' }] })`
- Header defaults: `backgroundColor: colors.primary`, `headerTintColor: '#fff'`

## UI Components

- Reuse shared components from `src/component/` before creating new ones
- New component path: `src/component/{ComponentName}/index.jsx`
- Colors: always import from `src/styles/colors` — no hex/rgb literals
- Fonts: `Poppins-Regular` (body text), `Poppins-SemiBold` (headings/labels)
- Font sizing: wrap with `RFValue()` from `react-native-responsive-fontsize`
- Responsive width: `Dimensions.get('screen').width * factor`
- Loading overlay: `<LoadingComp loading={isLoading} />`

## Styling

- Define styles at bottom of file: `const styles = StyleSheet.create({...})`
- Inline styles only for trivial one-off overrides
- Spacing defaults: `paddingHorizontal: 15`, `marginTop: 15`
- Card shadows: `elevation: 3` (subtle) to `elevation: 4` (prominent)
- Border radius: `8–10` for cards, `45` for circular badges/pills

## File Organization

- One screen component per file in `src/pages/{Feature}/`
- Sub-screens go in subfolders within the feature folder
- Each folder exports via `index.js`
- Group related screens by feature, not by type

## Error Handling

- Always show user-facing error: `Alert.alert('Peringatan', message)`
- Set loading to `false` in both success and error paths (`.then` and `.catch`)
- Use optional chaining for nullable data: `profile?.image`, `data?.results`
- Log errors to console in development for debugging

## Environment Variables

- Import: `import { APP_ENV, URL_SOCKET } from '@env'`
- All URLs, API keys, and secrets MUST live in `.env` (gitignored)
- Never hardcode environment-specific values in source files
