import jwt, { SignOptions} from "jsonwebtoken";

export const generateToken = (id: string, email: string, expiresIn: SignOptions["expiresIn"]) => {
    const payload = { id, email };
    const secretKey = process.env.JWT_SECRET;
    if(!secretKey) {
        throw new Error("JWT_SECRET is not defined in environment variables");
    }

    const token = jwt.sign(payload, secretKey, { expiresIn });
    return token;
}