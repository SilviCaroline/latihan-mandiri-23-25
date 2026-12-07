import React from 'react';
import CrudPage from './CrudPage';
import Form from '../components/MahasiswaForm';
import List from '../components/MahasiswaList';
export default function MahasiswaPage({logged,onLogout}){return <CrudPage key="mahasiswa" endpoint="/mahasiswa" field="nim" Form={Form} List={List} logged={logged} onLogout={onLogout}/>}
