import React from 'react';
import CrudPage from './CrudPage';
import Form from '../components/ProdiForm';
import List from '../components/ProdiList';
export default function ProdiPage({logged,onLogout}){return <CrudPage key="prodi" endpoint="/prodi" field="jenjang" Form={Form} List={List} logged={logged} onLogout={onLogout}/>}
