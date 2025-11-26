// 用于存放所有登录相关接口请求
import request from '@/utils/request'
// 1.获取图像验证码
export const getPicCode = () => {
  return request.get('/captcha/image', {
    headers: 'H5'
  })
}
// 2.获取短信验证码
export const getMsgCode = (captchaCode, captchaKey, mobile) => {
  return request.post('/captcha/sendSmsCaptcha', {
    headers: {
      platform: 'H5'
    },
    body: {
      form: {
        captchaCode,
        captchaKey,
        mobile
      }
    }
  })
}
