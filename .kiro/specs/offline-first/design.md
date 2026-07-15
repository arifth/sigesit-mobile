# Design Document: Offline-First Architecture for Sigesit Mobile

## Overview

Sigesit Mobile is a field service management app used by Teknisi (technicians) and Customers in areas with unreliable network connectivity. This design introduces an offline-first architecture that ensures critical workflows — task management, attendance/check-in, and performance viewing — remain fully functional without network access.

The approach uses MMKV for fast key-value caching of read-heavy data, a persistent mutation queue for write operations, and RTK Query's cache as the primary data layer with custom offline persistence. Sync is queue-based for mutations (optimistic updates with server reconciliation) and pull-based for data refresh (background sync when connectivity returns).

## Architecture

```mermaid
graph TD
    UI[React Native UI Layer] --> RTK[RTK Query Cache]
    UI --> HOOK[useNetworkStatus Hook]
    RTK --> BQ[Base Query with Offline Interceptor]
    BQ -->|Online| API[REST API Server]
    BQ -->|Offline| MQ[Mutation Queue - MMKV]
    RTK --> CACHE[Persistent Cache - MMKV]
    
    SYNC[Sync Engine] --> MQ
    SYNC --> API
    SYNC --> RTK
    SYNC -->|Conflict| CR[Conflict Resolver]
    
    HOOK --> SYNC
    HOOK --> UI
    
    subgraph Local Storage
        MMKV_DATA[MMKV - Cached Data]
        MMKV_QUEUE[MMKV - Mutation Queue]
        MMKV_META[MMKV - Sync Metadata]
    end
    
    CACHE --> MMKV_DATA
    MQ --> MMKV_QUEUE
    SYNC --> MMKV_META
```


## Sequence Diagrams

### Online Mutation Flow

```mermaid
sequenceDiagram
    participant U as UI Component
    participant R as RTK Query
    participant BQ as Base Query
    participant API as REST API
    participant C as MMKV Cache

    U->>R: dispatch mutation (e.g., checkin)
    R->>BQ: execute request
    BQ->>API: POST /api/v1/attendance/checkin
    API-->>BQ: 200 OK + response
    BQ-->>R: success result
    R->>C: persist updated cache
    R-->>U: render success state
```

### Offline Mutation Flow (Queue-Based)

```mermaid
sequenceDiagram
    participant U as UI Component
    participant R as RTK Query
    participant BQ as Offline Base Query
    participant Q as Mutation Queue (MMKV)
    participant SE as Sync Engine
    participant API as REST API

    U->>R: dispatch mutation (e.g., checkin)
    R->>BQ: execute request
    BQ-->>BQ: detect offline
    BQ->>Q: enqueue mutation with timestamp
    BQ-->>R: optimistic success
    R-->>U: render optimistic state

    Note over SE: Network restored
    SE->>Q: dequeue pending mutations (FIFO)
    SE->>API: POST /api/v1/attendance/checkin
    API-->>SE: 200 OK / 409 Conflict
    SE->>R: invalidate tags / update cache
    SE->>Q: remove processed item
```


### Data Refresh Flow (Pull-Based)

```mermaid
sequenceDiagram
    participant SE as Sync Engine
    participant NS as Network Status
    participant API as REST API
    participant RTK as RTK Query Cache
    participant MMKV as MMKV Storage

    NS->>SE: connectivity restored event
    SE->>SE: check lastSyncTimestamp
    SE->>API: GET /api/v1/tasks?updated_after={lastSync}
    API-->>SE: delta response (changed records)
    SE->>RTK: upsert cache entries
    SE->>MMKV: persist updated cache
    SE->>MMKV: update lastSyncTimestamp
```

## Components and Interfaces

### Component 1: OfflineStorageService

**Purpose**: Abstracts MMKV storage operations for cached data and mutation queue.

```typescript
interface OfflineStorageService {
  // Cache operations
  getCachedData<T>(key: string): T | null;
  setCachedData<T>(key: string, data: T, ttl?: number): void;
  invalidateCache(key: string): void;
  clearAllCache(): void;

  // Mutation queue operations
  enqueueMutation(mutation: PendingMutation): void;
  dequeueMutation(): PendingMutation | null;
  peekQueue(): PendingMutation[];
  getQueueSize(): number;
  removeMutation(id: string): void;

  // Sync metadata
  getLastSyncTimestamp(entity: string): number | null;
  setLastSyncTimestamp(entity: string, timestamp: number): void;
}
```

**Responsibilities**:
- Provide fast read/write to MMKV storage
- Manage TTL-based cache invalidation
- Maintain FIFO ordering for mutation queue
- Track sync timestamps per entity type


### Component 2: SyncEngine

**Purpose**: Orchestrates data synchronization between local storage and remote API.

```typescript
interface SyncEngine {
  // Core sync operations
  processQueue(): Promise<SyncResult>;
  pullUpdates(entities: EntityType[]): Promise<PullResult>;
  fullSync(): Promise<SyncResult>;

  // Status
  getSyncStatus(): SyncStatus;
  getLastSyncTime(): number | null;
  getPendingCount(): number;

  // Control
  pauseSync(): void;
  resumeSync(): void;
  retryFailed(): Promise<SyncResult>;
}

interface SyncResult {
  processed: number;
  failed: number;
  conflicts: ConflictRecord[];
}

interface PullResult {
  updated: number;
  deleted: number;
  entities: EntityType[];
}
```

**Responsibilities**:
- Process queued mutations in FIFO order when online
- Pull delta updates from server using last sync timestamps
- Handle retry logic with exponential backoff
- Report sync status to UI layer
- Detect and delegate conflicts to ConflictResolver

### Component 3: ConflictResolver

**Purpose**: Handles conflicts when offline mutations clash with server state.

```typescript
interface ConflictResolver {
  resolve(conflict: ConflictRecord): ConflictResolution;
  getStrategy(entityType: EntityType): ConflictStrategy;
}

type ConflictStrategy = 
  | 'server-wins'      // Server data takes precedence
  | 'client-wins'      // Local mutation takes precedence  
  | 'last-write-wins'  // Compare timestamps
  | 'manual';          // Queue for user resolution

interface ConflictRecord {
  id: string;
  entityType: EntityType;
  localVersion: any;
  serverVersion: any;
  localTimestamp: number;
  serverTimestamp: number;
  mutation: PendingMutation;
}

type ConflictResolution = 
  | { action: 'accept-server'; data: any }
  | { action: 'accept-local'; data: any }
  | { action: 'merge'; data: any }
  | { action: 'defer'; reason: string };
```

**Responsibilities**:
- Apply entity-specific conflict strategies
- Attendance: server-wins (GPS validation is server-side)
- Task status: last-write-wins with timestamp comparison
- Performance data: server-wins (read-only locally)


### Component 4: NetworkStatusProvider

**Purpose**: Detects and broadcasts network connectivity state to the entire app.

```typescript
interface NetworkStatusProvider {
  isOnline: boolean;
  connectionType: 'wifi' | 'cellular' | 'none' | 'unknown';
  isInternetReachable: boolean | null;
  lastOnlineAt: number | null;
  subscribe(listener: (status: NetworkStatus) => void): () => void;
}

interface NetworkStatus {
  isOnline: boolean;
  connectionType: string;
  isInternetReachable: boolean | null;
}
```

**Responsibilities**:
- Monitor network state changes via @react-native-community/netinfo
- Provide React hook `useNetworkStatus()` for components
- Trigger sync engine on connectivity restoration
- Distinguish between network availability and API reachability

### Component 5: OfflineAwareBaseQuery

**Purpose**: Custom RTK Query base query that intercepts requests when offline.

```typescript
interface OfflineAwareBaseQuery {
  (args: string | FetchArgs, api: BaseQueryApi, extraOptions: {
    offlineConfig?: {
      queueable?: boolean;       // Can this mutation be queued?
      optimisticUpdate?: boolean; // Show optimistic result?
      cacheKey?: string;         // Key for cached fallback
      ttl?: number;              // Cache time-to-live (ms)
    };
  }): Promise<QueryReturnValue<unknown, FetchBaseQueryError, {}>>;
}
```

**Responsibilities**:
- For queries (GET): return cached data when offline
- For mutations (POST/PUT/DELETE): queue mutation and return optimistic result
- Pass through to original baseQuery when online
- Tag queued mutations with metadata for sync engine

## Data Models


### PendingMutation

```typescript
interface PendingMutation {
  id: string;                    // UUID for tracking
  timestamp: number;             // Created at (unix ms)
  endpoint: string;              // RTK Query endpoint name
  method: 'POST' | 'PUT' | 'DELETE';
  url: string;                   // API path
  body: Record<string, any>;     // Request payload
  headers?: Record<string, string>;
  retryCount: number;            // Number of retry attempts
  maxRetries: number;            // Max retries before marking failed
  status: MutationStatus;
  entityType: EntityType;        // For conflict resolution strategy
  optimisticId?: string;         // ID used for optimistic UI update
  metadata?: {
    gpsCoordinates?: { lat: number; lng: number };
    capturedAt?: number;         // When action was performed offline
  };
}

type MutationStatus = 'pending' | 'processing' | 'failed' | 'conflict';

type EntityType = 
  | 'task'
  | 'attendance'
  | 'performance'
  | 'profile';
```

**Validation Rules**:
- `id` must be a valid UUID v4
- `timestamp` must be a valid unix millisecond timestamp
- `retryCount` must be >= 0 and <= `maxRetries`
- `url` must start with `/api/`
- `body` must be JSON-serializable
- GPS coordinates in metadata must be valid (-90 to 90 lat, -180 to 180 lng)

### CacheEntry

```typescript
interface CacheEntry<T = any> {
  key: string;                   // Cache key (e.g., 'tasks:list', 'attendance:today')
  data: T;                       // Cached response data
  timestamp: number;             // When data was cached
  ttl: number;                   // Time-to-live in milliseconds
  etag?: string;                 // Server ETag for conditional requests
  version: number;               // Schema version for migrations
}
```

**Validation Rules**:
- `key` must follow pattern `{entityType}:{identifier}`
- `ttl` must be positive integer, default 5 minutes for task list, 24h for performance
- `version` must match current schema version or trigger migration


### SyncMetadata

```typescript
interface SyncMetadata {
  entityType: EntityType;
  lastSyncTimestamp: number;     // Last successful sync time
  lastAttemptTimestamp: number;  // Last attempted sync time
  consecutiveFailures: number;  // For backoff calculation
  syncState: 'idle' | 'syncing' | 'error';
}
```

### Offline Priority Matrix

| Feature | Offline Read | Offline Write | Priority | Cache TTL | Strategy |
|---------|-------------|---------------|----------|-----------|----------|
| Task List | ✅ | ❌ | High | 5 min | Pull on reconnect |
| Task Detail | ✅ | ❌ | High | 10 min | Pull on reconnect |
| Task Status Update | N/A | ✅ | Critical | N/A | Queue + optimistic |
| Check-in/Check-out | N/A | ✅ | Critical | N/A | Queue with GPS metadata |
| Attendance History | ✅ | ❌ | Medium | 30 min | Pull on reconnect |
| Performance Data | ✅ | ❌ | Low | 1 hour | Pull on reconnect |
| Live Tracking | ❌ | ❌ (buffer) | Low | N/A | Buffer GPS, flush on reconnect |
| Profile | ✅ | ❌ | Low | 24 hours | Pull on reconnect |

## Algorithmic Pseudocode

### Offline-Aware Base Query Algorithm

```typescript
async function offlineAwareBaseQuery(
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: OfflineExtraOptions
): Promise<QueryReturnValue> {
  const networkStatus = getNetworkStatus();
  const isQuery = typeof args === 'string' || !args.method || args.method === 'GET';
  const offlineConfig = extraOptions?.offlineConfig;

  // ONLINE PATH: proceed normally, cache successful responses
  if (networkStatus.isOnline) {
    const result = await originalBaseQuery(args, api, extraOptions);
    
    if (result.data && isQuery && offlineConfig?.cacheKey) {
      offlineStorage.setCachedData(offlineConfig.cacheKey, result.data, offlineConfig.ttl);
    }
    
    return result;
  }

  // OFFLINE PATH - QUERIES: return cached data
  if (isQuery) {
    const cacheKey = offlineConfig?.cacheKey;
    if (cacheKey) {
      const cached = offlineStorage.getCachedData(cacheKey);
      if (cached !== null) {
        return { data: cached, meta: { fromCache: true } };
      }
    }
    return { error: { status: 'FETCH_ERROR', error: 'No network and no cached data' } };
  }

  // OFFLINE PATH - MUTATIONS: queue if allowed
  if (offlineConfig?.queueable) {
    const mutation: PendingMutation = {
      id: generateUUID(),
      timestamp: Date.now(),
      endpoint: getEndpointName(args),
      method: (args as FetchArgs).method as any,
      url: (args as FetchArgs).url as string,
      body: (args as FetchArgs).body as any,
      retryCount: 0,
      maxRetries: 3,
      status: 'pending',
      entityType: offlineConfig.entityType ?? 'task',
    };
    
    offlineStorage.enqueueMutation(mutation);
    
    if (offlineConfig.optimisticUpdate) {
      return { data: { queued: true, optimisticId: mutation.id } };
    }
  }

  return { error: { status: 'FETCH_ERROR', error: 'Offline - mutation queued' } };
}
```


**Preconditions:**
- `args` is a valid RTK Query request argument
- `api` provides access to Redux store state
- Network status service is initialized

**Postconditions:**
- If online: returns server response and caches it if cacheKey provided
- If offline + query: returns cached data or error
- If offline + queueable mutation: enqueues mutation, returns optimistic result
- If offline + non-queueable mutation: returns FETCH_ERROR

**Loop Invariants:** N/A (single-pass function)

### Sync Engine - Process Queue Algorithm

```typescript
async function processQueue(): Promise<SyncResult> {
  const result: SyncResult = { processed: 0, failed: 0, conflicts: [] };
  
  if (!getNetworkStatus().isOnline) {
    return result;
  }

  const queue = offlineStorage.peekQueue();
  
  for (const mutation of queue) {
    // Invariant: all previously processed items have been removed from queue
    
    if (mutation.retryCount >= mutation.maxRetries) {
      mutation.status = 'failed';
      result.failed++;
      continue;
    }

    try {
      const response = await executeApiCall(mutation);
      
      if (response.status === 409) {
        // Conflict detected
        const conflict: ConflictRecord = {
          id: generateUUID(),
          entityType: mutation.entityType,
          localVersion: mutation.body,
          serverVersion: response.data,
          localTimestamp: mutation.timestamp,
          serverTimestamp: response.data.updatedAt,
          mutation,
        };
        
        const resolution = conflictResolver.resolve(conflict);
        await applyResolution(resolution, mutation);
        result.conflicts.push(conflict);
      } else if (response.status >= 200 && response.status < 300) {
        // Success
        offlineStorage.removeMutation(mutation.id);
        result.processed++;
        
        // Invalidate related cache
        invalidateRelatedCache(mutation.entityType);
      } else {
        // Retryable error
        mutation.retryCount++;
        mutation.status = 'pending';
      }
    } catch (error) {
      // Network error during processing - stop queue
      mutation.retryCount++;
      break;
    }
  }

  return result;
}
```

**Preconditions:**
- Network is online (verified at start)
- Queue contains 0 or more PendingMutation items in FIFO order
- Each mutation has valid URL, method, and body

**Postconditions:**
- All processable mutations attempted in order
- Successfully processed mutations removed from queue
- Failed mutations have incremented retryCount
- Conflicts delegated to ConflictResolver
- Related caches invalidated after successful mutations

**Loop Invariants:**
- All mutations before current index have been processed or skipped
- Queue ordering (FIFO) is preserved
- Network status is checked before the loop (if disconnects mid-loop, caught by try/catch)


### Conflict Resolution Algorithm

```typescript
function resolveConflict(conflict: ConflictRecord): ConflictResolution {
  const strategy = getStrategy(conflict.entityType);

  switch (strategy) {
    case 'server-wins':
      // Attendance, Performance: server is authoritative
      return { action: 'accept-server', data: conflict.serverVersion };

    case 'client-wins':
      // Currently unused, reserved for future user-preference data
      return { action: 'accept-local', data: conflict.localVersion };

    case 'last-write-wins':
      // Task status updates: compare timestamps
      if (conflict.localTimestamp > conflict.serverTimestamp) {
        return { action: 'accept-local', data: conflict.localVersion };
      }
      return { action: 'accept-server', data: conflict.serverVersion };

    case 'manual':
      // Defer to user - queue for manual resolution
      return { action: 'defer', reason: 'Manual resolution required' };

    default:
      return { action: 'accept-server', data: conflict.serverVersion };
  }
}

function getStrategy(entityType: EntityType): ConflictStrategy {
  const strategies: Record<EntityType, ConflictStrategy> = {
    attendance: 'server-wins',
    task: 'last-write-wins',
    performance: 'server-wins',
    profile: 'last-write-wins',
  };
  return strategies[entityType];
}
```

**Preconditions:**
- Conflict contains both local and server versions with valid timestamps
- Entity type is a known EntityType value

**Postconditions:**
- Returns a single ConflictResolution action
- 'server-wins' returns server data unchanged
- 'last-write-wins' compares timestamps and selects newer version
- 'manual' defers resolution (does not modify data)

## Key Functions with Formal Specifications

### Function: useNetworkStatus()

```typescript
function useNetworkStatus(): {
  isOnline: boolean;
  connectionType: string;
  lastOnlineAt: number | null;
  pendingMutations: number;
}
```

**Preconditions:**
- Called within a React component tree
- NetInfo listener is registered at app startup

**Postconditions:**
- Returns current network status (reactive, re-renders on change)
- `isOnline` reflects actual API reachability, not just WiFi/cellular
- `pendingMutations` count matches actual queue size
- `lastOnlineAt` is null only if device has never been online since app start

### Function: useOfflineQuery()

```typescript
function useOfflineQuery<T>(
  endpoint: string,
  args: any,
  options?: { cacheKey: string; ttl?: number }
): {
  data: T | undefined;
  isLoading: boolean;
  isFromCache: boolean;
  error: any;
  refetch: () => void;
}
```

**Preconditions:**
- Called within Redux Provider context
- `cacheKey` is unique per data entity

**Postconditions:**
- When online: fetches fresh data from API, updates cache
- When offline: returns cached data if available within TTL
- `isFromCache` is true only when serving stale cached data
- `isLoading` is false when serving from cache
- Cache miss while offline returns `error` with descriptive message


### Function: useOfflineMutation()

```typescript
function useOfflineMutation<TArgs, TResult>(
  endpoint: string,
  options?: {
    entityType: EntityType;
    optimisticUpdate?: (args: TArgs) => Partial<TResult>;
    onQueued?: (mutationId: string) => void;
    onSynced?: (result: TResult) => void;
    onConflict?: (conflict: ConflictRecord) => void;
  }
): [
  trigger: (args: TArgs) => Promise<{ data?: TResult; error?: any; queued?: boolean }>,
  state: { isLoading: boolean; isQueued: boolean; queuePosition?: number }
]
```

**Preconditions:**
- Called within Redux Provider context
- `entityType` matches a valid entity type with defined conflict strategy

**Postconditions:**
- When online: executes mutation normally, returns server response
- When offline: queues mutation, applies optimistic update, returns `queued: true`
- `onQueued` callback fires immediately when mutation is queued
- `onSynced` callback fires when queued mutation is eventually processed
- `onConflict` callback fires if sync produces a conflict

### Function: initializeOfflineLayer()

```typescript
async function initializeOfflineLayer(): Promise<void>
```

**Preconditions:**
- Called once at app startup (in App.tsx)
- MMKV storage is accessible
- Redux store is configured

**Postconditions:**
- MMKV storage initialized
- Network status listener registered
- Sync engine started with interval-based polling
- Pending mutations from previous session recovered
- RTK Query cache rehydrated from MMKV

## Example Usage

### Setting up offline-aware RTK Query endpoints

```typescript
// src/store/useCase/task/taskService.ts
import { Api } from '../../service';

export const TaskService = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTaskList: builder.query<Task[], void>({
      query: () => '/api/v1/tasks/today',
      providesTags: ['Tasks'],
      extraOptions: {
        offlineConfig: {
          cacheKey: 'tasks:list:today',
          ttl: 5 * 60 * 1000, // 5 minutes
        },
      },
    }),

    updateTaskStatus: builder.mutation<Task, { taskId: string; status: string }>({
      query: ({ taskId, status }) => ({
        url: `/api/v1/tasks/${taskId}/status`,
        method: 'PUT',
        body: { status },
      }),
      invalidatesTags: ['Tasks'],
      extraOptions: {
        offlineConfig: {
          queueable: true,
          optimisticUpdate: true,
          entityType: 'task',
        },
      },
    }),
  }),
});

export const { useGetTaskListQuery, useUpdateTaskStatusMutation } = TaskService;
```


### Using offline hooks in a component

```typescript
// src/pages/Home/index.tsx (updated)
import { useGetTaskListQuery } from '../../store/useCase/task/taskService';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { OfflineBanner } from '../../component/OfflineBanner';

const HomeScreen = ({ navigation }: any) => {
  const { isOnline, pendingMutations } = useNetworkStatus();
  const { data: tasks, isLoading, isFromCache } = useGetTaskListQuery(undefined, {
    // RTK Query will use our offline-aware base query automatically
  });

  return (
    <View style={styles.container}>
      {!isOnline && <OfflineBanner pendingCount={pendingMutations} />}
      {isFromCache && <StaleDataIndicator />}
      
      {isLoading ? (
        <TaskListSkeleton count={3} />
      ) : (
        tasks?.map(task => <TaskCard key={task.id} {...task} />)
      )}
    </View>
  );
};
```

### Queuing attendance check-in offline

```typescript
// src/pages/AttendanceNew/index.tsx (updated)
import { useCheckinMutation } from '../../store/useCase/attendance/attendanceService';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';

const AttendanceNewScreen = ({ navigation }: any) => {
  const { isOnline } = useNetworkStatus();
  const [checkin, { isLoading, isQueued }] = useCheckinMutation(undefined, {
    entityType: 'attendance',
    optimisticUpdate: true,
    onQueued: (id) => {
      showToast('success', 'Presensi tersimpan offline. Akan disinkronkan saat online.');
    },
  });

  const handleCheckin = async () => {
    const position = await getCurrentPosition();
    const result = await checkin({
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      timestamp: Date.now(),
      type: 'checkin',
    });

    if (result.queued) {
      // Already handled by onQueued callback
    } else if (result.data) {
      showToast('success', `Berhasil masuk pada ${moment().format('HH:mm')}`);
    }
  };

  return (
    <TouchableOpacity style={styles.checkinButton} onPress={handleCheckin}>
      <Icon name="log-in" size={24} color={colors.white} />
      <Text style={styles.checkinText}>Masuk</Text>
      {isQueued && <Text style={styles.queuedText}>⏳ Menunggu sync</Text>}
    </TouchableOpacity>
  );
};
```

## Correctness Properties

1. **Queue Ordering Preservation**: ∀ mutations m1, m2 in queue: if m1.timestamp < m2.timestamp, then m1 is processed before m2 (FIFO guarantee).

2. **No Data Loss**: ∀ mutations enqueued while offline: the mutation persists in MMKV until either successfully synced or marked as permanently failed (retryCount >= maxRetries).

3. **Cache Consistency**: ∀ cache entries: after successful sync, cached data matches server state for the same entity and timestamp.

4. **Optimistic Rollback**: ∀ optimistic updates: if the corresponding mutation fails permanently, the optimistic state is reverted to the last known server state.

5. **Idempotency Safety**: ∀ mutations with GPS metadata (attendance): the server endpoint must be idempotent — replaying the same check-in with the same timestamp produces the same result, preventing duplicate attendance records.

6. **Connectivity Truthfulness**: The `isOnline` state reflects actual API reachability within 5 seconds of a network change event. `isOnline === true` implies the app can reach the API server.

7. **TTL Expiration**: ∀ cache entries with TTL: `Date.now() - entry.timestamp > entry.ttl` implies the entry is treated as stale and a fresh fetch is attempted when online.


## Error Handling

### Scenario 1: Network Loss During Mutation

**Condition**: Network disconnects between request sent and response received
**Response**: RTK Query's fetchBaseQuery throws FETCH_ERROR. Offline interceptor catches this, enqueues the mutation, and returns optimistic result.
**Recovery**: Sync engine retries on reconnection. If the server already processed the request (partial success), idempotency key prevents duplicates.

### Scenario 2: Queue Overflow

**Condition**: Device remains offline for extended period, queue grows beyond threshold (100 items)
**Response**: Oldest non-critical mutations (performance reads) are evicted. Critical mutations (attendance, task status) are never evicted.
**Recovery**: Warning shown to user: "Beberapa data belum tersinkronkan. Hubungkan ke internet."

### Scenario 3: Cache Schema Migration

**Condition**: App update changes data model, cached data has outdated schema
**Response**: Version field in CacheEntry is compared to current schema version. If mismatch, cached data is invalidated and fresh fetch is triggered.
**Recovery**: Graceful degradation — show loading state while fetching fresh data. No crash from schema mismatch.

### Scenario 4: Conflict on Sync

**Condition**: User updates task status offline, another user updates the same task on server
**Response**: Server returns 409. ConflictResolver applies entity-specific strategy (last-write-wins for tasks).
**Recovery**: If local wins, retry with force flag. If server wins, revert optimistic update and show toast notification.

### Scenario 5: GPS Data Captured Offline for Attendance

**Condition**: Technician checks in offline with GPS coordinates
**Response**: GPS coordinates and timestamp stored in mutation metadata. Queued for sync.
**Recovery**: Server validates GPS on sync. If location is invalid (too far from task site), server rejects with specific error. App shows notification: "Presensi ditolak: lokasi tidak valid."

## Testing Strategy

### Unit Testing Approach

- Test `OfflineStorageService` CRUD operations with mocked MMKV
- Test `ConflictResolver` with all strategy combinations
- Test `offlineAwareBaseQuery` with mocked network states (online, offline, transitioning)
- Test queue ordering: enqueue 10 mutations, verify dequeue order matches FIFO
- Test cache TTL: set entry with TTL=100ms, verify expired after 100ms
- Framework: Jest + React Native Testing Library

### Property-Based Testing Approach

**Property Test Library**: fast-check

Key properties to test:
- Queue integrity: for any sequence of enqueue/dequeue operations, queue size is always >= 0
- Conflict resolution determinism: same conflict input always produces same resolution
- Cache key uniqueness: no two different entities produce the same cache key
- Timestamp ordering: processed mutations always have timestamps <= current time

### Integration Testing Approach

- Test full offline→online cycle: go offline, perform mutations, go online, verify sync
- Test app startup with existing queue: restart app with pending mutations, verify they sync
- Test concurrent access: multiple components reading/writing cache simultaneously
- Mock NetInfo to simulate connectivity changes during sync
- Verify RTK Query cache rehydration from MMKV on app restart


## Performance Considerations

### Storage Choice: MMKV over AsyncStorage

- **MMKV**: ~30x faster than AsyncStorage for read/write operations, synchronous API available
- **Why not WatermelonDB/SQLite**: Task and attendance data is relatively flat (no complex relational queries). MMKV + JSON serialization is sufficient and adds minimal bundle size (~50KB vs ~2MB for WatermelonDB).
- **Why not AsyncStorage alone**: AsyncStorage is async-only and slow for frequent cache reads. MMKV provides synchronous access for cache hits, critical for smooth UI during offline mode.

### Cache Size Management

- Max total cache size: 50MB
- Per-entity limits: task list (1MB), attendance history (2MB), performance (500KB)
- LRU eviction when approaching limit
- Critical mutations are never evicted (attendance check-in/out, task status updates)

### Sync Throttling

- Minimum interval between sync attempts: 30 seconds
- Exponential backoff on consecutive failures: 30s → 60s → 120s → 300s (max 5 min)
- Background sync uses `requestIdleCallback` equivalent to avoid blocking UI thread
- Batch mutations where possible (max batch size: 10 items)

### Memory Management

- RTK Query cache is limited to 50 entries (default) with LRU eviction
- MMKV data is not loaded into JS memory until accessed
- Large payloads (images, documents) are stored as file references, not in MMKV

## Security Considerations

### Token Handling

- Auth token remains in AsyncStorage (existing pattern) — not duplicated in MMKV cache
- Queued mutations store endpoint URLs but NOT the token — token is attached at sync time from AsyncStorage
- If token expires before sync, queue processing pauses and prompts re-authentication

### Sensitive Data in Cache

- GPS coordinates in mutation metadata are stored encrypted if available (MMKV supports encryption)
- User profile data cached with shorter TTL (device loss scenario)
- Cache cleared on logout via `clearAllCache()` in logout flow

### Mutation Integrity

- Each queued mutation has a UUID for tracking and deduplication
- Mutations cannot be tampered with after enqueueing (MMKV is app-sandboxed)
- Server-side idempotency keys prevent replay attacks if sync retries duplicate

## Dependencies

| Package | Purpose | Bundle Impact |
|---------|---------|---------------|
| `react-native-mmkv` | Fast key-value storage for cache and queue | ~50KB |
| `@react-native-community/netinfo` | Network connectivity detection | ~30KB |
| `uuid` | Generate unique IDs for mutations | ~5KB |

**Note**: No heavy dependencies like WatermelonDB or SQLite are needed. The architecture leverages MMKV's performance with RTK Query's existing cache management for a lightweight solution.

### Compatibility with Existing Stack

- Integrates directly with existing `Api` (RTK Query createApi) in `src/store/service/index.ts`
- Wraps existing `baseQueryWith401Handler` — no changes to auth flow
- New RTK Query endpoints use `extraOptions.offlineConfig` — existing endpoints continue to work without changes
- Socket.IO live tracking remains online-only (GPS points buffered locally, flushed on reconnect)
