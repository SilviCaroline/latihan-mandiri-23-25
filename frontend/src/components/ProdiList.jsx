import React from 'react';
import Item from './ProdiItem';
export default function ProdiList({items,...props}){return <section>{items.length?items.map(item=><Item key={item._id} item={item} {...props}/>):<p>Belum ada data.</p>}</section>}
