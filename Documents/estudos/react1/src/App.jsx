import React from 'react';
import useFetch from './useFetch';

const App = () => {
  const { request, data, loading, error } = useFetch();

  React.useEffect(() => {
    request(`https://ranekapi.origamid.dev/json/api/produto/`);
  }, [request]);

  if (error) return <p>{error}</p>;
  if (loading) return <p>carregando...</p>;
  if (data)
    return (
      <div>
        {data.map((produto) => (
          <ul key={produto.id}>
            <li> {produto.nome}</li>
          </ul>
        ))}
      </div>
    );
  else return null;
};

export default App;
