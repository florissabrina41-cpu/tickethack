const mongoose = require('mongoose');

const connectionString = 'mongodb+srv://admin:K2V8BfpuDfe9CA2H@cluster0.dogtozg.mongodb.net/tickethack';

mongoose.connect(connectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connecté à MongoDB !'))
.catch(err => console.error('Erreur de connexion à MongoDB :', err));

// connection à mongoose