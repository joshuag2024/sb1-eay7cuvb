import { USE_MOCK_AUTH } from '../../config/auth';
import { MockAuthService } from '../mock/mockAuthService';
import { AuthService } from './authService';

// Export the appropriate service based on config
export const auth = USE_MOCK_AUTH ? MockAuthService : AuthService;