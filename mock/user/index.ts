import Mock from 'mockjs'

Mock.mock('/api/login', 'post', options => {
  const { username, password } = JSON.parse(options.body)
  if (username === 'admin' && password === '123456') {
    return {
      code: 200,
      message: '登录成功',
      data: {
        token: 'abcd1234'
      }
    }
  } else {
    return {
      code: 500,
      message: '用户名或密码错误,请重新登录'
    }
  }
})

