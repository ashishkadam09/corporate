import { combineReducers } from "redux";

// Front
import LayoutReducer from "./layouts/reducer";

// Authentication
import LoginReducer from "./auth/login/reducer";
import AccountReducer from "./auth/register/reducer";
import ForgetPasswordReducer from "./auth/forgetpwd/reducer";
import ProfileReducer from "./auth/profile/reducer";

//Chat
import chatReducer from "./chat/reducer";

// Tasks
import TasksReducer from "./tasks/reducer";

// Dashboard Cryto
import DashboardProjectReducer from "./dashboardProject/reducer";

// File Manager
import FileManagerReducer from "./fileManager/reducer";

// To do
import TodosReducer from "./todos/reducer";


// API Key
import APIKeyReducer from "./apiKey/reducer";

const rootReducer = combineReducers({
    Layout: LayoutReducer,
    Login: LoginReducer,
    Account: AccountReducer,
    ForgetPassword: ForgetPasswordReducer,
    Profile: ProfileReducer,
    Chat: chatReducer,
    Tasks: TasksReducer,
    DashboardProject: DashboardProjectReducer,
    FileManager: FileManagerReducer,
    Todos: TodosReducer,
    APIKey: APIKeyReducer
});

export default rootReducer;