import {combineReducers} from 'redux';

// customer
import areaReducers from './customers/areaReducers';
import authReducers from './customers/authReducers';
import categoryReducers from './customers/categoryReducers';
import mesinReducers from './customers/mesinReducers';
import paymentReducers from './customers/paymentReducers';
import profileReducers from './customers/profileReducers';

// teknisi
import authEmployeReducers from './teknisi/authEmployeReducers';
import taskReducers from './teknisi/taskReducers';
import performanceReducers from './teknisi/performanceReducers';

// socket
import socketReducers from './socket';

export default combineReducers({
  // customer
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
  socket: socketReducers,
});

export const CombinedReducers = {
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
  socket: socketReducers,
};
