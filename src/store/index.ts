//  library
import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {Api} from './service';
import {AuthSliceService} from './useCase/auth/authService';
import {TypedUseSelectorHook, useSelector, useDispatch} from 'react-redux';

// teknisi
import authEmployeReducers from './reducers/teknisi/authEmployeReducers';
import taskReducers from './reducers/teknisi/taskReducers';
import performanceReducers from './reducers/teknisi/performanceReducers';
import {authReducer} from './useCase/auth/auth';
import areaReducers from './reducers/customers/areaReducers';
import categoryReducers from './reducers/customers/categoryReducers';
import mesinReducers from './reducers/customers/mesinReducers';
import paymentReducers from './reducers/customers/paymentReducers';
import profileReducers from './reducers/customers/profileReducers';

const reducers = combineReducers({
  // rtk-query
  [AuthSliceService.reducerPath]: AuthSliceService.reducer,
  [Api.reducerPath]: Api.reducer,
  dataAuth: authReducer,

  // belum di refactor slices
  dataProfile: profileReducers,
  dataArea: areaReducers,
  dataCategory: categoryReducers,
  dataMesin: mesinReducers,
  dataPayment: paymentReducers,
  // teknisi
  dataAuthTeknisi: authEmployeReducers,
  dataTask: taskReducers,
  dataPerformance: performanceReducers,
  // socket
  // socket: socketReducers,
});
const store = configureStore({
  reducer: reducers,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(Api.middleware),
});

// export type
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof reducers>;

// export hooks with type
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export default store;
