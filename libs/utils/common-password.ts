import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
dotenv.config();

class commonService {

  /** Hash a password */
  async createPassword(simplePassword: string): Promise<string> {
    const saltRounds = parseInt(process.env.SALT || '10', 10); // default to 10 if not set
    return await bcrypt.hash(simplePassword, saltRounds);
  }

  /** Compare plain password with hash */
  async bcryptPassword(simplePassword: string, hashPassword: string): Promise<boolean> {
    return await bcrypt.compare(simplePassword, hashPassword);
  }
}


export const CommonService = new commonService()

