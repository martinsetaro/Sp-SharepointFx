import * as React from 'react';
import styles from './MiprimerComponente.module.scss';
import type { IMiprimerComponenteProps } from './IMiprimerComponenteProps';
import { TextField } from '@fluentui/react';
import { SPServices } from '../../../services/SPServices';
import { IListItem } from './IInterfaces';

// Definimos qué datos vamos a guardar en el estado
export interface IMiprimerComponenteState {
  items: IListItem[]; // Cambiamos 'any' por 'IListItem'
  filteredItems: IListItem[];
  loading: boolean;
}

export default class MiprimerComponente extends React.Component<IMiprimerComponenteProps, IMiprimerComponenteState> {
  
  // Inicializamos el estado
  constructor(props: IMiprimerComponenteProps) {
    super(props);
    this.state = {
      items: [],
      filteredItems: [],
      loading: true
    };
  }

  // Este método se ejecuta solo cuando el componente ya está en pantalla
  public async componentDidMount(): Promise<void> {
    await this._loadListData();
  }

  private async _loadListData(): Promise<void> {
    const service = new SPServices(this.props.context);
    
    // Ya no hace falta el nombre porque el servicio usa el GUID
    const data = await service.getListData(); 
    
    console.log("¡POR FIN! Datos recibidos:", data);
  
    const listItems = (data || []) as IListItem[];
    this.setState({
      items: listItems,
      filteredItems: listItems,
      loading: false
    });
  }
  
  // Forzamos a que newValue sea un string (aunque esté vacío)
private _onSearch = (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>, newValue?: string): void => {
  
  // Si newValue es undefined, usamos un texto vacío ""
  const textoBusqueda = (newValue || "").toLowerCase();

  if (!textoBusqueda) {
    this.setState({ filteredItems: this.state.items });
    return;
  }

  const filtered = this.state.items.filter(item => {
    return (
      (item.Title && item.Title.toLowerCase().indexOf(textoBusqueda) > -1) ||
      (item.DNI && item.DNI.toString().indexOf(textoBusqueda) > -1) ||
      (item.Sector && item.Sector.toLowerCase().indexOf(textoBusqueda) > -1) ||
      (item.Correo && item.Correo.toLowerCase().indexOf(textoBusqueda) > -1)
    );
  });

  this.setState({ filteredItems: filtered });
}

  public render(): React.ReactElement<IMiprimerComponenteProps> {
    const { filteredItems } = this.state;
  
    return (
      <section className={styles.miprimerComponente}>
        {/* AQUÍ EL TÍTULO */}
        <h1 className={styles.tituloPrincipal}>Gestión de Empleados - MoCaes</h1>
  
        <div className={styles.buscadorContenedor}>
          <TextField 
            label="Buscar por nombre, DNI o sector:" 
            onChange={this._onSearch} 
            placeholder="Ej: Marcelo o 2901..."
          />
        </div>
  
        <ul className={styles.listaEmpleados}>
          {filteredItems.map((item) => (
            <li key={item.Id} className={styles.itemEmpleado}>
              <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#1b5e20' }}>
                {item.Title}
              </div>
              <div style={{ color: '#666', fontSize: '14px' }}>
                <span><strong>DNI:</strong> {item.DNI}</span> | 
                <span><strong> Sector:</strong> {item.Sector}</span>
              </div>
              <div style={{ color: '#888', fontSize: '12px' }}>
                {item.Correo}
              </div>
            </li>
          ))}
        </ul>
  
        {filteredItems.length === 0 && (
          <p style={{ textAlign: 'center', color: '#999' }}>No se encontraron empleados con ese criterio.</p>
        )}
      </section>
    );
  }



}