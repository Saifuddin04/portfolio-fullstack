import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

// Generate Token
export const generateToken = (
  userId: string
) => {
  return jwt.sign(
    { userId },
    JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// Verify Token
export const verifyToken = (
  token: string
) => {
  try {
    return jwt.verify(
      token,
      JWT_SECRET
    );
  } catch (error) {
    return null;
  }
};