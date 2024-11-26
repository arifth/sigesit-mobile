import {createStore, applyMiddleware} from 'redux';
import thunk from 'redux-thunk';
import {composeWithDevTools} from 'redux-devtools-extension';
import {configureStore} from '@reduxjs/toolkit';

import areaReducers from './reducers/customers/areaReducers';
import categoryReducers from './reducers/customers/categoryReducers';
import mesinReducers from './reducers/customers/mesinReducers';
import paymentReducers from './reducers/customers/paymentReducers';
import profileReducers from './reducers/customers/profileReducers';

// teknisi
import authEmployeReducers from './reducers/teknisi/authEmployeReducers';
import taskReducers from './reducers/teknisi/taskReducers';
import performanceReducers from './reducers/teknisi/performanceReducers';
import authReducers from './reducers/customers/authReducers';
import socketReducers from './reducers/socket/index';
import {Api} from './service';
import {AuthSliceService} from './useCase/auth/authService';

import rootReducer from './reducers';

const initalState = {};

const middleware = [thunk];

const stores = createStore(
  rootReducer,
  initalState,
  composeWithDevTools(applyMiddleware(...middleware)),
);

const store = configureStore({
  reducer: {
    // rtk-query
    [AuthSliceService.reducerPath]: AuthSliceService.reducer,
    [Api.reducerPath]: Api.reducer,
    dataAuth: authReducers,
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
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(Api.middleware),
});

export default store;
