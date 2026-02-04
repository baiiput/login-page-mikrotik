var cfgLogin = {
  default: 0,
  option: 1,

  voucher: {
    value: "default",
    _comment: "default / upper / lower",
  },

  member: {
    value: "default",
    _comment: "default / upper / lower",
  },

  scan_qrcode: {
    status: 0,
    url: "https://eriiksanjaya.github.io/qr",
  },

  input_field: {
    hidden_label: {
      // 1 = sembunyikan label input
      status: 0,
    },

    hidden_input: {
      // 1 = sembunyikan input
      status: 0,
    },

    input_value: {
      // biasanya di rumah sakit, hanya tombol login saja
      // tidak ada masukkan voucher / username password
      // maka isi di sini
      username: "",
      password: "",
    },
  },

  label: {
    title: "登录",
    sub_title: "用于 Wi-Fi 接入",

    option_login: {
      voucher: "Voucher",
      member: "Member",
      trial: "Trial",
      scan: "Scan",
    },

    button: {
      login: "Login",
      logout: "Logout",
    },

    form: {
      voucher_label: "输入密码",
      voucher_placeholder: "输入密码",

      member_label: "Room Number",
      member_placeholder: "input room number",

      password_label: "Password",
      password_placeholder: "input password",
    },

    status: {
      login: "Info Login",
      logout: "Info Logout",
    },
  },
};
