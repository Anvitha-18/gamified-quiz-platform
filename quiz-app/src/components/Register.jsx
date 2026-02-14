// import { registerUser } from "../firebase/auth";
// import { saveUserData } from "../firebase/firestore";

// const handleRegister = async () => {
//   try {
//     const userCredential = await registerUser(email, password);
//     const user = userCredential.user;

//     await saveUserData(user.uid, {
//       email,
//       role,
//       points: 0,
//       badges: []
//     });

//     alert("Registration successful!");
//   } catch (error) {
//     alert(error.message);
//   }
// };