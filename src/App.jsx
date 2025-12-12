import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.css';

function App() {

  const [data, setData] = useState([])

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,population,capital')
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  return (

    <>
    <h1 className="text-center my-3">Tabla de paises</h1>
      <table className='table table-bordered table-striped'>
        <thead className="text-center">
          <tr>
            <th>Nombre</th>
            <th>Nombre oficial</th>
            <th>Capital</th>
            <th>Población</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {
            data.map((item) => (
              <tr key={item.name.common}>
                <td>{item.name.common}</td>
                <td>{item.name.official}</td>
                <td>{item.capital}</td>
                <td>{item.population}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </>
  )
}

export default App