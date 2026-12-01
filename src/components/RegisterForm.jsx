const RegisterForm = () => (
  <form className="form">
    <div className="field">
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" autoComplete="name" required />
    </div>
    <div className="field">
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        name="email"
        type="email"
        autoComplete="email"
        aria-describedby="register-email-help"
        required
      />
      <p id="register-email-help" className="help">
        Usa tu correo institucional, por ejemplo usuario@espe.edu.ec.
      </p>
    </div>
    <div className="field">
      <label htmlFor="register-career">Carrera</label>
      <select id="register-career" name="career" defaultValue="" required>
        <option value="" disabled>
          Elige tu carrera
        </option>
        <option value="software">Software</option>
        <option value="ti">Tecnologías de la Información</option>
        <option value="telematica">Telemática</option>
      </select>
    </div>
    <button type="submit" className="button">
      Registrarme
    </button>
  </form>
);

export default RegisterForm;
