import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secret_key = process.env.JWT_SECRET_KEY;

function authentication(req, res, next) {
	const authorization = req.headers.authorization;

	if (!authorization) {
		return res.status(401).json({ error: "Token no proporcionado" });
	}

	const [scheme, token] = authorization.trim().split(/\s+/);

	if (!scheme || scheme.toLowerCase() !== "bearer" || !token) {
		return res.status(401).json({ error: "Formato de Authorization inválido" });
	}

	if (!secret_key) {
		return res.status(500).json({ error: "JWT_SECRET_KEY no configurada" });
	}

	jwt.verify(token, secret_key, (err, decoded) => {
		if (err) {
			return res.status(403).json({ error: "Token inválido o expirado" });
		}

		req.user = decoded;
		next();
	});
}

export default authentication;

