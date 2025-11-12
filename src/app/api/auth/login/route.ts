import { NextRequest, NextResponse } from 'next/server';
import { loginUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email e senha são obrigatórios' },
        { status: 400 }
      );
    }

    const user = await loginUser(email, password);

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        plan: user.plan,
        is_admin: user.is_admin,
        strategies_used: user.strategies_used,
        scale_uses: user.scale_uses,
        clone_uses: user.clone_uses,
        free_trial_used: user.free_trial_used,
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: error.message || 'Credenciais inválidas' },
      { status: 401 }
    );
  }
}
