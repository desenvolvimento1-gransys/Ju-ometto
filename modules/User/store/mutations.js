const SET_FORMDATA = (state, obj) => {
    state.formData = obj
}

const SET_FORMERRORS = (state, obj) => {
    state.formErrors = obj
}

const SET_USER = (state, obj) => {
    state.user = obj
}

const SET_LOGINERRORS = (state, obj) => {
    state.loginErrors = obj
}

const SET_STARTAPPP = (state, obj) => {
    state.startApp = obj
}

const SET_ACCOUNTLOSTERRORS = (state, obj) => {
    state.errorsAccountLost = obj
}

const SET_RESETPASSWORDERRORS = (state, obj) => {
    state.resetPasswordErrors = obj
}

const OPEN_ONLY = (state, modal) => {
  state.showLogin = modal === 'login';
  state.showRegister = modal === 'register';
  state.showForget = modal === 'forget';
};

const SET_LOGIN = (state, val) => { state.showLogin = val; };
const SET_REGISTER = (state, val) => { state.showRegister =  val; };
const SET_FORGET = (state, val) => { state.showForget = val; };

const CLOSE_LOGIN = (state,val) => {
  state.showLogin = val;
};
const CLOSE_REGISTER = (state,val) => {
  state.showRegister = val;
};

const CLOSE_FORGET = (state,val) => {
  state.showForget = val;
};


export default {
    SET_FORMDATA,
    SET_FORMERRORS,
    SET_USER,
    SET_LOGINERRORS,
    SET_STARTAPPP,
    SET_ACCOUNTLOSTERRORS,
    SET_RESETPASSWORDERRORS,
    OPEN_ONLY,
    SET_LOGIN,
    SET_REGISTER,
    SET_FORGET,
    CLOSE_LOGIN,
    CLOSE_REGISTER,
    CLOSE_FORGET

}