import React, { useState, useEffect } from 'react';
import axios from 'axios';
const MatkulList = () => {
    const [matkuls, setMatkuls] = useState([]);
    useEffect(() => {
        axios.get('http://localhost:3000/api/matkul') // Pastikan port sesuai dengan backend
            .then(response => {
                console.log('Data dari API:', response.data);
                setMatkuls([response.data]);
            })
            .catch(error => console.error('Error fetching data:',
                error));
    }, []);
    return (
        <div>
            <h2>Daftar Mata Kuliah</h2>
            <ul>
                {matkuls.length > 0 ? (
                    matkuls.map(matkul => (
                        <li key={matkul.id}>
                            {matkul.nama} | SKS: {matkul.sks} SKS | Hari: {matkul.Hari} | Jam: {matkul.Jam}
                        </li>
                    ))
                ) : (
                    <p>Data tidak tersedia</p>
                )}
            </ul>
        </div>
    );
};

export default MatkulList;