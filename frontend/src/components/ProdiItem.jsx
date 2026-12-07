import React from 'react';
export default function ProdiItem({item,logged,onEdit,onDelete,busy}){return <article className="panel item"><div><strong>{item.nama}</strong><p>Jenjang: {item.jenjang}</p></div>{logged&&<div><button disabled={busy} onClick={()=>onEdit(item)}>Edit</button> <button className="danger" disabled={busy} onClick={()=>onDelete(item)}>Hapus</button></div>}</article>}
