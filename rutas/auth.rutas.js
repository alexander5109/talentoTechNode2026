import express from "express";

const router = express.Router();

router.post("/login", async (req, res) => {
	try {
		const { email, password } = req.body;

		// Validación básica
		if (!email || !password) {
			return res.status(400).json({
				error: "Email y contraseña son obligatorios"
			});
		}

		// Autenticación mediante Firebase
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

		// Credenciales inválidas
		if (!response.ok) {
			return res.status(401).json({
				error: "Credenciales inválidas"
			});
		}

		// Login exitoso
		res.json({
			tokenType: "Bearer",
			accessToken: data.idToken,
			expiresIn: data.expiresIn,
			user: {
				id: data.localId,
				email: data.email
			}
		});

	} catch (error) {
		console.error("Error de autenticación:", error);

		res.status(500).json({
			error: "Error interno de autenticación"
		});
	}
});

export default router;
