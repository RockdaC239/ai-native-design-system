import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Button, DataTable, Table, TableHead, TableRow, TableHeader, TableBody, TableCell, TableContainer, TableToolbar, TableToolbarContent, TableToolbarSearch, Tag, Modal, Header, HeaderName, Content, Grid, Column, Theme} from '@carbon/react';
import '@carbon/styles/css/styles.css';
import './carbon-local.css';

const initialRows = [
  {id:'MW-104',asset:'North station',type:'Pump inspection',owner:'Amira Chen',status:'Awaiting review',date:'20 Dec 2026'},
  {id:'MW-103',asset:'East station',type:'Sensor calibration',owner:'Luis Ortiz',status:'In progress',date:'19 Dec 2026'},
  {id:'MW-102',asset:'West site',type:'Valve inspection',owner:'Mei Zhang',status:'Complete',date:'18 Dec 2026'},
  {id:'MW-101',asset:'North station',type:'Telemetry fault',owner:'Luis Ortiz',status:'Awaiting review',date:'17 Dec 2026'},
  {id:'MW-100',asset:'South station',type:'Routine check',owner:'Amira Chen',status:'Complete',date:'16 Dec 2026'}
];
const headers=[{key:'id',header:'Work order'},{key:'asset',header:'Asset'},{key:'type',header:'Task'},{key:'owner',header:'Assigned to'},{key:'status',header:'Status'},{key:'date',header:'Updated'}];
function App(){
  const [rows,setRows]=useState(initialRows);
  const [open,setOpen]=useState(false);
  function addOrder(){
    setRows(current=>[{id:'MW-105',asset:'Central station',type:'Verification',owner:'Unassigned',status:'Awaiting review',date:'20 Dec 2026'},...current]);
    setOpen(false);
  }
  return <Theme theme="white" className="app-theme">
    <Header aria-label="Meridian Works"><HeaderName href="#operations" prefix="Meridian">Works</HeaderName></Header>
    <Content id="operations">
      <Grid fullWidth className="workspace">
        <Column sm={4} md={8} lg={16}><p className="context-label">Operations / Service management · <span lang="zh-Hans">工单管理</span></p><h1>Work orders</h1><p className="description">Review asset maintenance, assign responsibilities and track outstanding work.</p></Column>
        <Column sm={4} md={8} lg={16}><section className="summary" aria-label="Work order overview">
          <div><span>Open orders</span><strong>{rows.filter(x=>x.status!=='Complete').length}</strong></div>
          <div><span>Awaiting review</span><strong>{rows.filter(x=>x.status==='Awaiting review').length}</strong></div>
          <div><span>Complete</span><strong>{rows.filter(x=>x.status==='Complete').length}</strong></div>
        </section></Column>
        <Column sm={4} md={8} lg={16}><DataTable rows={rows} headers={headers} isSortable>{({rows,headers,getHeaderProps,getRowProps,getTableProps,getTableContainerProps,onInputChange})=><TableContainer title="Maintenance records" description="Synthetic test data · December 2026" {...getTableContainerProps()}>
          <TableToolbar><TableToolbarContent><TableToolbarSearch persistent onChange={onInputChange}/><Button id="primary" onClick={()=>setOpen(true)}>Create work order</Button></TableToolbarContent></TableToolbar>
          <p className="scroll-hint">Scroll horizontally to view all columns.</p><div className="table-scroll" role="region" aria-label="Maintenance records" tabIndex={0}><Table {...getTableProps()}><TableHead><TableRow>{headers.map(header=><TableHeader {...getHeaderProps({header})} key={header.key}>{header.header}</TableHeader>)}</TableRow></TableHead><TableBody>{rows.map(row=><TableRow {...getRowProps({row})} key={row.id}>{row.cells.map(cell=><TableCell key={cell.id}>{cell.info.header==='status'?<Tag type={cell.value==='Complete'?'green':cell.value==='Awaiting review'?'warm-gray':'blue'}>{cell.value}</Tag>:cell.value}</TableCell>)}</TableRow>)}</TableBody></Table></div>
        </TableContainer>}</DataTable></Column>
      </Grid>
      <Modal open={open} modalHeading="Create a work order" primaryButtonText="Create" secondaryButtonText="Cancel" onRequestClose={()=>setOpen(false)} onRequestSubmit={addOrder}><p>Create a demo verification order for Central station. It will appear at the top of the table.</p></Modal>
    </Content>
  </Theme>
}
createRoot(document.getElementById('root')).render(<App/>);
