"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function DetalhesClima() {
  const params = useParams();
  const nomeDaCidade = params?.name as string; 
  
  const [resultado, setResultado] = useState<any>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarDados() {
      if (!nomeDaCidade) return;

      try {
        const cidadeLimpa = decodeURIComponent(nomeDaCidade).trim();
        const url = `https://weather-api-production-aff5.up.railway.app/api/weather?cidade=${encodeURIComponent(cidadeLimpa)}`;
        
        const res = await fetch(url);

        if (!res.ok) {
          setErro("Cidade não encontrada no banco de dados.");
          return;
        }

        const dados = await res.json();
        setResultado(dados);
      } catch (e) {
        setErro("Erro ao conectar com a API no Railway.");
      }
    }

    carregarDados();
  }, [nomeDaCidade]);

  return (
    <main className="container">
      <div className="weather-card">
        <h2>Detalhes do Clima</h2>

        {!resultado && !erro && <p>Buscando informações para {nomeDaCidade ? decodeURIComponent(nomeDaCidade) : ""}...</p>}

        {erro && <p style={{ color: '#ff4444', fontWeight: 'bold' }}>{erro}</p>}

        {resultado && (
          <>
            <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{resultado.name}</h3>
            
            {resultado.weather[0].icon && (
              <img 
                src={`https://openweathermap.org/img/wn/${resultado.weather[0].icon}@4x.png`} 
                alt={resultado.weather[0].description}
                style={{ width: '150px', height: '150px', margin: '0 auto' }}
              />
            )}

            <p className="description" style={{ textTransform: 'capitalize', fontSize: '1.2rem' }}>
              {resultado.weather[0].description}
            </p>

            <div className="details-extra" style={{ marginTop: '1.5rem' }}>
              <p><strong>Temperatura:</strong> {resultado.main.temp}°C</p>
              <p><strong>Sensação:</strong> {resultado.main.feels_like}°C</p>
              <p><strong>Umidade:</strong> {resultado.main.humidity}%</p>
              <p><strong>Vento:</strong> {resultado.wind.speed} km/h</p>
            </div>
          </>
        )}

        <div style={{ marginTop: '2rem' }}>
          <Link href="/" className="btn-link-outline">Voltar para Início</Link>
        </div>
      </div>
    </main>
  );
}