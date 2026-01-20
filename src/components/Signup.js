//src/components/signup

  function Signup (){
    return (
  <section id="inscription">
    <h1>Inscription à LearnTech</h1>
    <form action="#" method="POST">
        <label for="name">Nom complet :</label>
        <input type="text" id="name" name="name" required/><br/><br/>
        
        <label for="email">Adresse e-mail :</label>
        <input type="email" id="email" name="email" required/><br/><br/>
        
        <label for="password">Mot de passe :</label>
        <input type="password" id="password" name="password" required/><br/><br/>

        <label for="user-type">Type d'utilisateur :</label>
        <select id="user-type" name="user-type" required>
            <option value="learner">Apprenant</option>
            <option value="teacher">Enseignant</option>
        </select><br/><br/>
        
        <button type="submit">S'inscrire</button>
    </form>
</section>
    )
}

export default Signup;