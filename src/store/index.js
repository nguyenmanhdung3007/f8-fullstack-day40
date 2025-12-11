import { legacy_createStore } from "redux";
import rootReducer from "./rootReducer";

const store = legacy_createStore(rootReducer);

// có thể export ra nhiều thứ khác nên export lẻ
export { store };
