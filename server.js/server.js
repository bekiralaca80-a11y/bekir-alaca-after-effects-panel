import express from 'express';
import cors from 'cors';
const app=express(); app.use(cors()); app.use(express.json());
const licenses=new Map([['BA-DEMO-2027',{active:true,customer:'demo',maxDevices:2,devices:new Set()}]]);
app.get('/health',(_q,r)=>r.json({ok:true,product:'Bekir Alaca After Effects'}));
app.post('/v1/activate',(q,r)=>{const key=String(q.body?.key||'').trim().toUpperCase(),deviceId=String(q.body?.deviceId||'').trim();const l=licenses.get(key);if(!key||!deviceId)return r.status(400).json({valid:false,error:'key_and_device_required'});if(!l?.active)return r.status(403).json({valid:false,error:'invalid_license'});if(!l.devices.has(deviceId)&&l.devices.size>=l.maxDevices)return r.status(403).json({valid:false,error:'device_limit_reached'});l.devices.add(deviceId);r.json({valid:true,customer:l.customer,expires:null})});
app.post('/v1/deactivate',(q,r)=>{const l=licenses.get(String(q.body?.key||'').trim().toUpperCase());if(l)l.devices.delete(String(q.body?.deviceId||''));r.json({ok:true})});
app.listen(process.env.PORT||8787);
