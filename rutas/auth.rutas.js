import express from "express";

const router = express.Router();


async function login(req, res) {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({
				error: "Email y contraseña son obligatorios"
			});
		}
		const response = await fetch(
			`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_API_KEY}`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					email,
					password,
					returnSecureToken: true
				})
			}
		);

		const data = await response.json();
		if (!response.ok) {
			return res.status(401).json({
				error: "Credenciales inválidas"
			});
		} else {
			res.json({
				tokenType: "Bearer",
				accessToken: data.idToken,
				expiresIn: data.expiresIn,
				user: {
					id: data.localId,
					email: data.email
				}
			});
		}

	} catch (error) {
		console.error("Error de autenticación:", error);

		res.status(500).json({
			error: "Error interno de autenticación"
		});
	}
}

router.post("/login", login);

export default router;
