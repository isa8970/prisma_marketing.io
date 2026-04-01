import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [campanas, setcampanas] = useState([]);
  const [clienteId, setClienteId] = useState('');
  const [fechaI, setFechaI] = useState('');
  const [fechaF, setFechaF] = useState('');
  const [presupuesto, setPresupuesto] = useState('');
  const [costo, setCosto] = useState('');
  const [solicitudes, setSolicitudes] = useState('');

  const [editandoID, setEditandoID] = useState(null);

  const eliminarCampana = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/campanas/${id}`);
      getcampanas();
    } catch (error) {
      console.error(error.message);
    }
  }

  const editarCampana = (campana) => {
    setClienteId(campana.id_cliente);
    setFechaI(campana.fecha_inicio.slice(0,10));
    setFechaF(campana.fecha_fin.slice(0,10));
    setPresupuesto(campana.presupuesto);
    setCosto(campana.costo);
    setSolicitudes(campana.solicitudes);
    setEditandoID(campana.id_campana);
  } 

  const cancelarEdicion = () => {
    setClienteId('');
    setFechaI('');
    setFechaF('');
    setPresupuesto('');
    setCosto('');
    setSolicitudes('');
    setEditandoID(null);
  };

  const getcampanas = async () => {
    try {
      const res = await axios.get('http://localhost:5000/campanas');
      setcampanas(res.data);
      console.log(res.data);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getcampanas();
  }, []);


  const onSubmitForm = async (e) => {
    e.preventDefault();
    try {
      if (editandoID) {
        await axios.put(`http://localhost:5000/campanas/${editandoID}`, {
          id_cliente: clienteId,
          fecha_inicio: fechaI,
          fecha_fin: fechaF,
          presupuesto: presupuesto,
          costo: costo,
          solicitudes: solicitudes
        });
        setEditandoID(null);
      } else {
      await axios.post('http://localhost:5000/campanas', {
        id_cliente: clienteId,
        fecha_inicio: fechaI,
        fecha_fin: fechaF,
        presupuesto: presupuesto,
        costo: costo,
        solicitudes: solicitudes
      });
    }
      setClienteId('');
      setFechaI('');
      setFechaF('');
      setPresupuesto('');
      setCosto('');
      setSolicitudes('');
      getcampanas();
    } catch (error) {
      console.error(error.message);
    }
  };

  const inputStyle = {
    borderColor: '#BCCCDC',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: '5px',
    width: '100%',
    boxSizing: 'border-box',
    padding: '6px 8px',
  };

  const labelStyle = {
    fontFamily: 'Arial, sans-serif',
    fontWeight: 'lighter',
    color: '#9AA6B2',
    marginBottom: '4px',
    display: 'block',
  };

const thStyle = {
  padding: '10px 14px',
  textAlign: 'left',
  fontWeight: 'bold',
};

const tdStyle = {
  padding: '10px 14px',
  borderBottom: '1px solid #BCCCDC',
};


  const formatearFecha = (fecha) => {
    if (!fecha) return '_';
    return fecha.slice(0,10).split('-').reverse().join('/');
  }

  return (

    <div style={{ backgroundColor: '#dde4ec', minHeight: '100vh', display: 'flex', justifyContent: 'center'}}>
      <form onSubmit={onSubmitForm} style={{ backgroundColor: '#F8FAFC', justifySelf: 'center', marginTop: '2em', borderRadius: '10px', padding: '20px', marginBottom: '2em', marginLeft: '2em', marginTop: '2em', flex: 1}}>
        <h1 style={{ fontFamily: 'Arial, sans-serif', fontSize: '2em', fontWeight: 'bold', color: '#556ce1' }}>
         {editandoID ? 'Editar Campaña' : 'Campaña Nueva'}
        </h1>
        
        {/* Id del cliente */}
       
        <div style={{ marginBottom: '12px' }}>
          <label style={labelStyle}>Cliente ID</label>
          <input type="text" value={clienteId} onChange={(e) => setClienteId(e.target.value)} placeholder="ID" style={inputStyle} />
        </div>

        {/* Fechas */}

        <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Fecha de Inicio</label>
            <input type="date" value={fechaI} onChange={(e) => setFechaI(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Fecha Final</label>
            <input type="date" value={fechaF} onChange={(e) => setFechaF(e.target.value)} style={inputStyle} />
          </div>
        </div>

{/* Presupuesto y Costo */}

        <div style={{ marginBottom: '12px' }}>
          <label style={labelStyle}>Presupuesto</label>
          <input type="number" value={presupuesto} onChange={(e) => setPresupuesto(e.target.value)} placeholder="$" style={inputStyle} />
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label style={labelStyle}>Costo</label>
          <input type="number" value={costo} onChange={(e) => setCosto(e.target.value)} placeholder="$" style={inputStyle} />
        </div>

        {/* Solicitudes */}

        <div style={{ marginBottom: '12px' }}>
          <label style={labelStyle}>Solicitudes</label>
          <textarea value={solicitudes} onChange={(e) => setSolicitudes(e.target.value)} placeholder="Ingrese sus Solicitudes" style={inputStyle} rows={4} resize="vertical" />
        </div>


        <div style={{ marginBottom: '12px' }}>
          <button type="submit" style={{ backgroundColor: '#556ce1', color: '#F8FAFC', border: 'none', borderRadius: '5px', padding: '10px', cursor: 'pointer', marginRight: '6px' }}>
            {editandoID ? 'Actualizar' : 'Guardar'}
          </button>

          {editandoID && (
            <button type='button' onClick={cancelarEdicion}
            style={{backgroundColor: '#556ce1', color: '#F8FAFC', border: 'none', borderRadius: '5px', padding: '10px', cursor: 'pointer'}}>
              Cancelar
            </button>
          )}
        </div>

      </form>

{/* las campañas capturadas */}

      <div style={{ backgroundColor: '#F8FAFC', justifySelf: 'center', marginTop: '2em', borderRadius: '10px', padding: '20px', flex: 2, marginBottom: '2em', marginLeft: '2em', marginTop: '2em', marginRight: '2em'}}>

        <h2 style={{ fontFamily:'Arial, sans-serif', color: '#556ce1', fontSize: '2em', fontWeight: 'bold'}}>Campañas Capturadas</h2>        

        <div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'Arial, sans-serif', fontSize: '0.9em'}}>
            <thead>
              <tr style={{ backgroundColor: '#BCCCDC', color: '#F8FAFC'}}>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Cliente_id</th>
                <th style={thStyle}>Inicio</th>
                <th style={thStyle}>Fin</th>
                <th style={thStyle}>Presupuesto</th>
                <th style={thStyle}>Costo</th>
                <th style={thStyle}>Solicitudes</th>
                <th style={thStyle}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {campanas.map((campana, index) => (
                <tr key={campana.id_campana} style={{ backgroundColor: index % 2 === 0 ? '#F8FAFC' : '#EFF3F8'}}>
                  <td style={tdStyle}>{campana.id_campana}</td>
                  <td style={tdStyle}>{campana.id_cliente}</td>
                  <td style={tdStyle}>{formatearFecha(campana.fecha_inicio)}</td>
                  <td style={tdStyle}>{formatearFecha(campana.fecha_fin)}</td>
                  <td style={tdStyle}>${campana.presupuesto}</td>
                  <td style={tdStyle}>${campana.costo}</td>
                  <td style={tdStyle}>{campana.solicitudes}</td>
                  <td style={tdStyle}>
                    <button onClick={() => editarCampana(campana)} style={{ backgroundColor: '#556ce1', color: '#F8FAFC', border: 'none', borderRadius: '5px', padding: '6px 12px', cursor: 'pointer', marginRight: '6px' }}>
                      Editar
                    </button>
                    <button onClick={() => eliminarCampana(campana.id_campana)} style={{ backgroundColor: '#e15555', color: '#F8FAFC', border: 'none', borderRadius: '5px', padding: '6px 12px', cursor: 'pointer' }}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    
  );
}

export default App;