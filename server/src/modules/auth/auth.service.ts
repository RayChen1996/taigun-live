import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  register(data: any) {
    return {
      message: '註冊成功',
      data: {
        userId: '1',
        name: data.name,
        email: data.email,
      },
    };
  }

  login(data: any) {
    return {
      message: '登入成功',
      data: {
        accessToken: 'mock_token_' + Math.random().toString(36),
        userId: '1',
        name: '使用者名稱',
        email: data.username,
      },
    };
  }

  validateToken(token: string) {
    return {
      message: '驗證成功',
      data: {
        userId: '1',
        isValid: true,
      },
    };
  }
}
