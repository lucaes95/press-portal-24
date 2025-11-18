// use-user-id.ts (o dove lo hai)
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

type JwtPayload = {
  userId: number;
  email: string;
  iat: number;
  exp: number;
};

const UseUserId = async (): Promise<number | null> => {
  const cookieStore = cookies();
  const token = cookieStore.get("auth")?.value;

  if (!token) {
    return null;
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error("JWT_SECRET mancante nelle env");
      return null;
    }

    const payload = jwt.verify(token, secret) as JwtPayload;
    return payload.userId;
  } catch (err) {
    console.error("Errore verifica JWT in UseUserId:", err);
    return null;
  }
};

export default UseUserId;
