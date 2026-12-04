import {Link} from "react-router-dom"
import foto from "../../images/foto-perfil-edit.png"


import "./Home.css"

const Home = () => {
  return (
    <div className='main-container'>
      <div className='introduction-div'>
        <h1>Futura desenvolvedora</h1> 
        <p className="aboutme-p">
          Olá, me chamo Vitória Freitas tenho 23 anos e estou em busca de construir uma excelente carreira na área da computação.
        </p>    
        <h2>Um pouco sobre mim</h2>
          <div className="skills-div">
            <div className="skills-h3">
              <h3>Habilidades: </h3>
              <h3>Faculdade/Cursos:</h3>
            </div>
            <div className="skills-p">
              <p>
                C#, .NET, NodeJS, Express, ReactJS, SQLServer, PostgreSQL
              </p>
              <p className="line"></p>
              <p >
                Formada em faculdade de Análise e Desenvolvimento de Sistemas na UNIP em 2026. 
                Desenvolvo desde de 2024, tenho o conhecimento em JavaScript com o uso de ReactJS e NodeJS, C#, .NET,
                SQLServer, PostgreSQL.
                Conheça meus projetos que evidenciam meus conhecimentos e certificados clicando:
              <Link className="link" to="/sobremim"> Aqui</Link>
              </p>
            </div>
            <Link className="btn" to="/sobremim"><button className="projects-btn">Projetos Pessoais</button></Link>
        </div>  
      </div>
      <div className='foto-div'>
          <img src={foto} alt="Foto de perfil" />
      </div>
    </div>
  )
}

export default Home