import jwt from "jsonwebtoken";


const loginController = {
	async login(req, res) {
		const { email, password } = req.body;

		if (typeof email !== "string" || !email.trim() ||
			typeof password !== "string" || !password) {
			return res.status(400).json({
				error: "Email y contraseña son obligatorios"
			});
		}

		const configuredEmail = process.env.TEST_EMAIL;
		const configuredPassword = process.env.TEST_PASSWORD;
		const secretKey = process.env.JWT_SECRET_KEY;

		if (!configuredEmail || !configuredPassword || !secretKey) {
			return res.status(500).json({
				error: "Configuración de autenticación incompleta"
			});
		}

		if (email.trim().toLowerCase() !== configuredEmail.trim().toLowerCase() ||
			password !== configuredPassword) {
			return res.status(401).json({
				error: "Credenciales inválidas"
			});
		}

		const accessToken = jwt.sign(
			{ email: configuredEmail },
			secretKey,
			{ expiresIn: "2h" }
		);

		return res.json({
			tokenType: "Bearer",
			accessToken,
			expiresIn: 7200,
			user: { email: configuredEmail }
		});
	}
};

export { loginController };