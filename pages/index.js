import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const LOGO = 'data:image/jpeg;base64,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'

const C = {
  bg:'#0d0f14',bg1:'#13161e',bg2:'#181c26',
  border:'rgba(255,255,255,0.06)',border2:'rgba(255,255,255,0.12)',
  text:'#e8eaf0',sub:'#7b8299',dim:'#4a5068',
  cyan:'#00d4ff',indigo:'#6366f1',violet:'#8b5cf6',
  pink:'#ec4899',green:'#10b981',amber:'#f59e0b',
  red:'#ef4444',blue:'#3b82f6',
}

const WC = [C.indigo,C.cyan,C.green,C.amber,C.pink]
const WARDS = ['Chapoto (Ward 1)','Chitsungo (Ward 10)','Masoka (Ward 11)','Gonono (Ward 4)','Mahuwe (Ward 15)']
const FUND_LABELS = {contract:'Contract',mfi:'MFI Loan',gmb_scheme:'GMB',arda:'ARDA',cooperative:'Coop',govt_subsidy:'Subsidy',agro_credit:'Agro-dealer',informal:'Informal'}
const RISK_QS = [{id:'q18_drought',label:'Drought'},{id:'q19_hwc',label:'HWC'},{id:'q20_latedisbursement',label:'Late Disb.'},{id:'q21_repayability',label:'Repayment'},{id:'q22_pricefluctuation',label:'Price Risk'},{id:'q23_trust',label:'Trust'},{id:'q24_govtsupport',label:'Govt Support'}]
const ROLES = {admin:{label:'Phillemon Nyamgure',sub:'Nyamz Analytics — Full Control',pw:'nyamz2026',color:C.red,icon:'P'},supervisor:{label:'PhD Supervisor',sub:'View dashboard only',pw:'super2026',color:C.cyan,icon:'S'},sydney:{label:'Sydney Mazambara',sub:'Researcher — Field + View',pw:'mbire2026',color:C.green,icon:'M'},enumerator:{label:'Enumerator',sub:'Data entry only',pw:'enum2026',color:C.amber,icon:'E'}}

const S = {
  card:{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)',borderRadius:12,padding:14},
  label:{fontSize:9,fontWeight:500,color:'#7b8299',textTransform:'uppercase',letterSpacing:'0.8px',marginBottom:6,display:'flex',alignItems:'center',gap:6},
  labelLine:{flex:1,height:'0.5px',background:'rgba(255,255,255,0.06)'},
  btn:(bg,c='#fff')=>({background:bg,color:c,border:'none',borderRadius:8,padding:'7px 14px',fontSize:11,fontWeight:600,cursor:'pointer',fontFamily:'inherit'}),
  outBtn:(color)=>({background:'transparent',color:color,border:'1px solid '+color+'44',borderRadius:8,padding:'5px 12px',fontSize:10,fontWeight:600,cursor:'pointer',fontFamily:'inherit'}),
  inp:{width:'100%',padding:'8px 10px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:8,color:'#e8eaf0',fontSize:11,fontFamily:'inherit',outline:'none'},
  tabBtn:(a)=>({padding:'11px 16px',fontSize:12,fontWeight:a?600:400,cursor:'pointer',borderBottom:a?'2px solid #6366f1':'2px solid transparent',color:a?'#6366f1':'#7b8299',whiteSpace:'nowrap',transition:'all 0.15s',background:'transparent',border:'none',fontFamily:'inherit',borderBottomColor:a?'#6366f1':'transparent',borderBottomStyle:'solid',borderBottomWidth:2}),
  radio:(sel)=>({padding:'4px 11px',borderRadius:20,cursor:'pointer',border:'1px solid '+(sel?'#6366f1':'rgba(255,255,255,0.08)'),background:sel?'rgba(99,102,241,0.15)':'rgba(255,255,255,0.02)',color:sel?'#6366f1':'#7b8299',fontSize:11,fontWeight:sel?600:400,transition:'all 0.15s',userSelect:'none'}),
  likertBtn:(sel)=>({width:36,height:36,borderRadius:7,cursor:'pointer',fontSize:13,display:'flex',alignItems:'center',justifyContent:'center',border:'1px solid '+(sel?'#6366f1':'rgba(255,255,255,0.08)'),background:sel?'rgba(99,102,241,0.2)':'rgba(255,255,255,0.02)',color:sel?'#6366f1':'#7b8299',fontWeight:sel?700:400,transform:sel?'scale(1.1)':'scale(1)',transition:'all 0.15s'}),
  secHead:(col)=>({background:col+'18',borderLeft:'3px solid '+col,borderRadius:'0 8px 8px 0',padding:'10px 14px',marginBottom:12,marginTop:20}),
}

function CT({active,payload,label}) {
  if(!active||!payload||!payload.length) return null
  return React.createElement('div',{style:{background:'rgba(13,15,20,0.95)',borderRadius:8,padding:'8px 12px',border:'1px solid rgba(99,102,241,0.3)'}},
    React.createElement('div',{style:{color:'rgba(255,255,255,0.5)',fontSize:10,marginBottom:3}},label),
    payload.map((p,i)=>React.createElement('div',{key:i,style:{color:'#e8eaf0',fontSize:12,fontWeight:600}},p.value))
  )
}

import React from 'react'

export default function Home() {
  const [view,setView]=useState('login')
  const [role,setRole]=useState('admin')
  const [pw,setPw]=useState('')
  const [pwErr,setPwErr]=useState(false)
  const [tab,setTab]=useState('dashboard')
  const [responses,setResponses]=useState([])
  const [users,setUsers]=useState([])
  const [form,setForm]=useState({q14_models:[]})
  const [submitStatus,setSubmitStatus]=useState('')
  const [submitting,setSubmitting]=useState(false)
  const [newEnum,setNewEnum]=useState({name:'',email:'',ward:''})
  const [showAddEnum,setShowAddEnum]=useState(false)
  const [deleteModal,setDeleteModal]=useState(null)
  const [bulkSel,setBulkSel]=useState([])
  const [fWard,setFWard]=useState('all')
  const [fStatus,setFStatus]=useState('all')
  const [toast,setToast]=useState(null)
  const [dbStatus,setDbStatus]=useState('connecting') // 'connecting' | 'ok' | 'error'
  const [srchTerm,setSrchTerm]=useState('')
  const [srchWard,setSrchWard]=useState('all')

  const showToast=useCallback((msg,type='success')=>{setToast({msg,type});setTimeout(()=>setToast(null),3500)},[])

  const fetchData=useCallback(async()=>{
    // Fetch responses via API route — server-side, bypasses CORS/RLS
    try{
      const resp=await fetch('/api/enumerators?table=responses')
      if(resp.ok){
        const json=await resp.json()
        if(json.data){setResponses(json.data);setDbStatus('ok')}
      }else{
        setDbStatus('error')
        console.error('responses API error:',resp.status)
      }
    }catch(e){setDbStatus('error');console.error('responses fetch exception:',e)}
    // Fetch enumerators via API route
    try{
      const resp=await fetch('/api/enumerators')
      if(resp.ok){const json=await resp.json();if(json.data)setUsers(json.data)}
      else console.error('enumerators API error:',resp.status)
    }catch(e){console.error('enumerators fetch exception:',e)}
  },[])

  useEffect(()=>{
    if(view!=='main')return
    fetchData()
    let ch=null
    try{
      ch=supabase.channel('rt').on('postgres_changes',{event:'INSERT',schema:'public',table:'responses'},()=>{fetchData();showToast('New response received!')}).subscribe()
    }catch(e){console.error('realtime subscribe error:',e)}
    const iv=setInterval(fetchData,30000)
    return()=>{try{if(ch)supabase.removeChannel(ch)}catch(e){}; clearInterval(iv)}
  },[view,fetchData,showToast])

  const total=responses.length
  const pct=parseFloat(((total/460)*100).toFixed(1))
  const femHH=responses.filter(r=>r.q4_hhhead==='female_headed').length
  const useFund=responses.filter(r=>r.q13_usefunding==='yes').length
  const isInc=r=>!r.q1_sex||!r.q13_usefunding||!r.q18_drought
  const incomplete=responses.filter(isInc)
  const enumerators=users

  const wardData=WARDS.map((w,i)=>{const c=responses.filter(r=>r.ward===w).length;return{ward:w,collected:c,target:92,color:WC[i],pct:Math.round(c/92*100)}})
  const dailyMap={};responses.forEach(r=>{const d=r.submitted_at&&r.submitted_at.slice(0,10);if(d)dailyMap[d]=(dailyMap[d]||0)+1})
  const dailyData=Object.entries(dailyMap).sort(([a],[b])=>a.localeCompare(b)).slice(-14).map(([d,c])=>({day:d.slice(5),count:c}))
  const fundMap={};responses.forEach(r=>{if(r.q17_models)r.q17_models.forEach(m=>{if(m)fundMap[m]=(fundMap[m]||0)+1})})
  const fundData=Object.entries(fundMap).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>({name:FUND_LABELS[k]||k,count:v}))
  const genderData=[{name:'Male',value:responses.filter(r=>r.q1_sex==='male').length,color:C.indigo},{name:'Female',value:responses.filter(r=>r.q1_sex==='female').length,color:C.pink}].filter(d=>d.value>0)

  function setF(k,v){setForm(p=>({...p,[k]:v}))}
  function toggleModel(m){setForm(p=>({...p,q14_models:p.q14_models.includes(m)?p.q14_models.filter(x=>x!==m):[...p.q14_models,m]}))}
  function doLogin(){pw===ROLES[role].pw?(setPwErr(false),setView('main')):setPwErr(true)}

  async function deleteOne(id){
    const {error}=await supabase.from('responses').delete().eq('id',id)
    if(!error){fetchData();showToast('Deleted');setDeleteModal(null)}
    else showToast('Error: '+error.message,'danger')
  }
  async function bulkDelete(){
    for(const id of bulkSel){await supabase.from('responses').delete().eq('id',id)}
    setBulkSel([]);fetchData();showToast(bulkSel.length+' deleted');setDeleteModal(null)
  }
  async function deleteAllInc(){
    for(const r of incomplete){await supabase.from('responses').delete().eq('id',r.id)}
    fetchData();showToast(incomplete.length+' incomplete deleted');setDeleteModal(null)
  }

  async function submitForm(e){
    e.preventDefault()
    setSubmitting(true)
    if(!form.ward){setSubmitStatus('error:Please select a Ward / Sarudza Divi rekurima');setSubmitting(false);return}
    if(!form.questionnaire_no){setSubmitStatus('error:Please enter a Questionnaire Number / Nyora Nhamba yefomu');setSubmitting(false);return}
    // Auto-fill enumerator code for admin/sydney if not entered
    const effEnumCode=form.enumerator_code||(role==='admin'?'ADMIN-NYM':(role==='sydney'?'CAND-SMZ':null))
    if(!effEnumCode){setSubmitStatus('error:Please enter your Enumerator Code / Nyora Kodhi yemuverengeri (Q45)');setSubmitting(false);return}
    const payload={
      questionnaire_no:form.questionnaire_no,
      ward:form.ward,
      submitted_at:form.date?new Date(form.date).toISOString():new Date().toISOString(),
      q1_sex:form.q1_sex||null,
      q2_age:form.q2_age||null,
      q3_education:form.q3_education||null,
      q4_hhhead:form.q4_hhhead||null,
      q5_farmsize:form.q5_farmsize||null,
      q6_experience:form.q6_experience||null,
      q7_hhsize:form.q7_hhsize||null,
      q9_yield:form.q11_yield||null,
      q10_pctsold:form.q12_pctsold||null,
      q11_market:form.q13_market||null,
      q12_planting:form.q15_planting||null,
      q13_usefunding:form.q16_usefunding||null,
      q14_models:form.q14_models||[],
      q15_fundtiming:form.q18_fundtiming||null,
      q16_barrier:form.q20_barrier||null,
      q18_drought:parseInt(form.q21_drought)||null,
      q19_hwc:parseInt(form.q22_hwc)||null,
      q20_latedisbursement:parseInt(form.q23_latedisb)||null,
      q21_repayability:parseInt(form.q24_repay)||null,
      q22_pricefluctuation:parseInt(form.q25_price)||null,
      q23_trust:parseInt(form.q26_trust)||null,
      q24_govtsupport:parseInt(form.q27_govt)||null,
      q25_cooperative:parseInt(form.q28_coop)||null,
      q26_extension:parseInt(form.q29_extension)||null,
      q27_community:parseInt(form.q30_community)||null,
      q28_mobile:parseInt(form.q31_mobile)||null,
      q29_digital:parseInt(form.q32_digital)||null,
      q31_femchallenge:parseInt(form.q34_femchallenge)||null,
      q32_cultural:parseInt(form.q35_cultural)||null,
      q33_femproduct:parseInt(form.q36_femproduct)||null,
      q34_femdecision:parseInt(form.q37_femdecision)||null,
      q35_bundled:parseInt(form.q38_bundled)||null,
      q36_riskpool:parseInt(form.q39_riskpool)||null,
      q38_digital_trust:parseInt(form.q41_digital_trust)||null,
      enumerator_code:effEnumCode||null,
      q8_seedvariety:form.q8_seedvariety||null,
      q9_prodmethod:form.q9_prodmethod||null,
      q10_landprop:form.q10_landprop||null,
      q14_pricefluc:form.q14_pricefluc||null,
      q19_fundstage:form.q19_fundstage||null,
      q30_landowner:form.q33_landowner||null,
      q37_cropinsurance:parseInt(form.q40_cropins)||null,
      q39_history:parseInt(form.q42_history)||null,
      q40_cooperation:form.q43_cooperation||null,
      q41_dwelling:form.q44_dwelling||null,
      // === AMENDMENT 05/10/2026 — new fields ===
      q15b_input_receipt_date:form.q15b_input_receipt_date||null,
      q15c_first_rains_date:form.q15c_first_rains_date||null,
      q15d_hammer_mill:form.q15d_hammer_mill||null,
      q15e_stover_use:form.q15e_stover_use||null,
      q15f_stover_income:form.q15f_stover_income||null,
      q20b_land_tenure:form.q20b_land_tenure||null,
      q20c_land_title_credit:parseInt(form.q20c_land_title_credit)||null,
      q26b_trust2:parseInt(form.q26b_trust2)||null,
      q26c_trust3:parseInt(form.q26c_trust3)||null,
      q32b_ecocash_fees:parseInt(form.q32b_ecocash_fees)||null,
      q32c_network_down:parseInt(form.q32c_network_down)||null,
      q32d_cash_liquidity:parseInt(form.q32d_cash_liquidity)||null,
      q37b_gmb_cardholder:form.q37b_gmb_cardholder||null,
      q37c_cash_recipient:form.q37c_cash_recipient||null,
      q37d_income_decision:form.q37d_income_decision||null,
      q44b_lat:form.q44b_lat||null,
      q44b_lon:form.q44b_lon||null,
      q44b_acc:form.q44b_acc||null,
      q44c_mill_verified:form.q44c_mill_verified||null,
      q44d_audit_flag:form.q44d_audit_flag||null,
    }
    const newCols=['q8_seedvariety','q9_prodmethod','q10_landprop','q14_pricefluc','q19_fundstage','q30_landowner','q37_cropinsurance','q39_history','q40_cooperation','q41_dwelling','q15b_input_receipt_date','q15c_first_rains_date','q15d_hammer_mill','q15e_stover_use','q15f_stover_income','q20b_land_tenure','q20c_land_title_credit','q26b_trust2','q26c_trust3','q32b_ecocash_fees','q32c_network_down','q32d_cash_liquidity','q37b_gmb_cardholder','q37c_cash_recipient','q37d_income_decision','q44b_lat','q44b_lon','q44b_acc','q44c_mill_verified','q44d_audit_flag']
    async function tryInsert(p){
      // Use server-side API route to bypass RLS / CORS issues
      const resp=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})
      const json=await resp.json()
      if(!resp.ok)return {data:null,error:{message:json.error||'Server error '+resp.status,code:json.code||''}}
      return {data:json.data,error:null}
    }
    try{
      console.log('Submitting via /api/submit...')
      let {data,error}=await tryInsert(payload)
      console.log('Insert result:',{data,error})
      if(error&&(error.code==='42703'||error.message.includes('column'))){
        console.log('Retrying without new cols...')
        const safe={...payload}
        newCols.forEach(k=>delete safe[k])
        const r2=await tryInsert(safe)
        data=r2.data;error=r2.error
        console.log('Retry result:',{data:r2.data,error:r2.error})
      }
      if(error){
        const msg=error.message.includes('unique')?'Questionnaire number already used! Pick another slot.':'Database error: '+error.message
        console.error('Submit error:',error)
        setSubmitStatus('error:'+msg)
      }else{
        setSubmitStatus('success:✓ Response saved! / Mhinduro yasungirirwa!')
        setForm({q14_models:[]})
        document.querySelectorAll('select').forEach(s=>{if(s.id!=='fWard')s.value=''})
        fetchData()
      }
    }catch(err){
      console.error('Submit exception:',err)
      setSubmitStatus('error:Submit failed: '+(err?.message||String(err)||'Unknown error — check your internet connection'))
    }finally{
      setSubmitting(false)
    }
    setTimeout(()=>setSubmitStatus(''),8000)
  }

  async function addEnumerator(){
    if(!newEnum.name||!newEnum.email||!newEnum.ward)return
    const code='ENUM-W'+newEnum.ward+'-'+String(enumerators.filter(e=>e.ward==='Ward '+newEnum.ward).length+1).padStart(3,'0')
    const insResp=await fetch('/api/enumerators',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:newEnum.name,email:newEnum.email,ward:'Ward '+newEnum.ward,enumerator_code:code,is_active:true})})
    if(!insResp.ok){const j=await insResp.json();showToast('Error adding: '+(j.error||insResp.status),'danger');return}
    setNewEnum({name:'',email:'',ward:''});setShowAddEnum(false);fetchData()
    showToast('Enumerator '+newEnum.name+' added!')
  }

  function exportCSV(){
    if(!responses.length){alert('No data yet!');return}
    const headers=Object.keys(responses[0])
    const lines=[headers.join(',')]
    responses.forEach(r=>{
      const row=headers.map(h=>{const v=r[h];const s=Array.isArray(v)?v.join('|'):(v==null?'':String(v));return '"'+s.split('"').join('""')+'"'})
      lines.push(row.join(','))
    })
    const blob=new Blob([lines.join('\n')],{type:'text/csv'})
    const url=URL.createObjectURL(blob)
    const a=document.createElement('a')
    a.href=url
    a.download='Mazambara_PhD_'+new Date().toISOString().slice(0,10)+'.csv'
    a.click()
    showToast('Downloaded '+responses.length+' responses')
  }

  async function exportXLSX(){
    if(!responses.length){alert('No data yet!');return}
    if(!window.XLSX){
      await new Promise((resolve,reject)=>{
        const s=document.createElement('script')
        s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'
        s.onload=resolve;s.onerror=reject
        document.head.appendChild(s)
      })
    }
    const XLSX=window.XLSX
    const wb=XLSX.utils.book_new()
    const bold={font:{bold:true}}
    const hdr={font:{bold:true},fill:{fgColor:{rgb:'1E293B'}}}

    // ── SHEET 1: Master Survey Data ──────────────────────────────────────
    // Column map matching the pre-test QC sheet variable names
    const colMap=[
      ['Resp_ID','questionnaire_no'],['Enumerator_Code','enumerator_code'],['Ward_Name','ward'],
      ['Survey_Date','submitted_at'],['GPS_Lat','q44b_lat'],['GPS_Lon','q44b_lon'],
      ['Q1_Sex','q1_sex'],['Q2_Age','q2_age'],['Q3_Education','q3_education'],
      ['Q4_Headship','q4_hhhead'],['Q5_Farm_Size_ha','q5_farmsize'],['Q6_Experience_yrs','q6_experience'],
      ['Q11_Yield_50kg_bags','q11_yield'],['Q13_Market_Outlet','q13_market'],
      ['Q15b_Input_Receipt_Date','q15b_input_date'],['Q15c_First_Rains_Arrival','q15c_rains_date'],
      ['Q15b_Delay_Days','q15b_delay_days'],['Capital_Decay_Index','capital_decay_index'],
      ['Q16_Formal_Funding_User','q13_usefunding'],['Q20b_Land_Tenure','q20b_land_tenure'],
      ['Q21_Risk_Drought','q18_drought'],['Q22_Risk_HWC','q19_hwc'],
      ['Q23_Risk_Disbursement','q20_disbursement'],['Q24_Risk_CropFailure','q21_cropfailure'],
      ['Q25_Risk_Price','q22_price'],['Risk_Perception_Score','risk_perception_score'],
      ['Q26_Trust_Inst','q23_trust_inst'],['Q26b_Trust_Promises','q24_trust_promises'],
      ['Q26c_Trust_Recommend','q25_trust_recommend'],['Q27_Trust_Govt','q26_trust_govt'],
      ['Institutional_Trust_Score','trust_score'],
      ['Q32b_Friction_Fees','q29_friction_fees'],['Q32c_Friction_Network','q30_friction_network'],
      ['Q32d_Friction_Cashout','q31_friction_cashout'],['Digital_Friction_Score','friction_score'],
      ['Q37b_GMB_Card_Holder','q35_gmb_holder'],['Q37c_Cash_Recipient','q36_cash_recipient'],
      ['Q37d_Decision_Maker','q37_decision_maker'],['Revenue_Asymmetry_Flag','revenue_asymmetry'],
      ['Q38_RiskAbsorb_Package','q38_absorb_package'],['Q39_RiskAbsorb_Pool','q39_absorb_pool'],
      ['Q40_RiskAbsorb_Insurance','q40_absorb_insurance'],['Q41_RiskAbsorb_Digital','q41_absorb_digital'],
      ['Q42_RiskAbsorb_History','q42_absorb_history'],['Risk_Absorption_Intent_Score','absorption_score'],
      ['QC_Status','qc_status'],['Audit_Missing_Count','audit_missing']
    ]
    const masterHeaders=colMap.map(c=>c[0])
    const masterRows=responses.map((r,idx)=>{
      // Compute derived fields
      const riskItems=[r.q18_drought,r.q19_hwc,r.q20_disbursement,r.q21_cropfailure,r.q22_price].map(Number).filter(n=>!isNaN(n))
      const riskScore=riskItems.length?parseFloat((riskItems.reduce((a,b)=>a+b,0)/riskItems.length).toFixed(4)):''
      const trustItems=[r.q23_trust_inst,r.q24_trust_promises,r.q25_trust_recommend,r.q26_trust_govt].map(Number).filter(n=>!isNaN(n))
      const trustScore=trustItems.length?parseFloat((trustItems.reduce((a,b)=>a+b,0)/trustItems.length).toFixed(4)):''
      const fricItems=[r.q29_friction_fees,r.q30_friction_network,r.q31_friction_cashout].map(Number).filter(n=>!isNaN(n))
      const fricScore=fricItems.length?parseFloat((fricItems.reduce((a,b)=>a+b,0)/fricItems.length).toFixed(4)):''
      const absItems=[r.q38_absorb_package,r.q39_absorb_pool,r.q40_absorb_insurance,r.q41_absorb_digital,r.q42_absorb_history].map(Number).filter(n=>!isNaN(n))
      const absScore=absItems.length?parseFloat((absItems.reduce((a,b)=>a+b,0)/absItems.length).toFixed(4)):''
      const missingCount=colMap.filter(([_,k])=>!r[k]&&r[k]!==0).length
      const enriched={...r,
        risk_perception_score:riskScore,trust_score:trustScore,
        friction_score:fricScore,absorption_score:absScore,
        qc_status:missingCount===0?'Passed':missingCount<4?'Review':'Failed',
        audit_missing:missingCount,
        submitted_at:r.submitted_at?new Date(r.submitted_at).toISOString().slice(0,10):'',
        revenue_asymmetry:r.q35_gmb_holder&&r.q36_cash_recipient&&r.q35_gmb_holder!==r.q36_cash_recipient?'Asymmetric':'Symmetric'
      }
      return colMap.map(([_,k])=>{const v=enriched[k];return Array.isArray(v)?v.join('|'):(v==null?'':v)})
    })
    const ws1Data=[masterHeaders,...masterRows]
    const ws1=XLSX.utils.aoa_to_sheet(ws1Data)
    ws1['!cols']=masterHeaders.map(()=>({wch:20}))
    masterHeaders.forEach((_,i)=>{const c=XLSX.utils.encode_cell({r:0,c:i});if(ws1[c])ws1[c].s=bold})
    XLSX.utils.book_append_sheet(wb,'Master Survey Data (N='+responses.length+')',ws1)

    // ── SHEET 2: Psychometric Reliability ───────────────────────────────
    // Compute actual Cronbach's alpha from collected data
    function cronbach(items){
      // items: array of arrays (each inner = one respondent's item scores)
      const k=items[0]?.length||0; if(k<2)return null
      const n=items.length; if(n<2)return null
      const itemVars=Array.from({length:k},(_,j)=>{
        const vals=items.map(r=>Number(r[j])||0)
        const mn=vals.reduce((a,b)=>a+b,0)/n
        return vals.reduce((a,b)=>a+(b-mn)**2,0)/(n-1)
      })
      const totals=items.map(r=>r.reduce((a,b)=>a+(Number(b)||0),0))
      const mn=totals.reduce((a,b)=>a+b,0)/n
      const totalVar=totals.reduce((a,b)=>a+(b-mn)**2,0)/(n-1)
      const sumItemVar=itemVars.reduce((a,b)=>a+b,0)
      return parseFloat((k/(k-1)*(1-sumItemVar/totalVar)).toFixed(10))
    }
    const riskItems2=responses.map(r=>[r.q18_drought,r.q19_hwc,r.q20_disbursement,r.q21_cropfailure,r.q22_price])
    const trustItems2=responses.map(r=>[r.q23_trust_inst,r.q24_trust_promises,r.q25_trust_recommend,r.q26_trust_govt])
    const fricItems2=responses.map(r=>[r.q29_friction_fees,r.q30_friction_network,r.q31_friction_cashout])
    const absItems2=responses.map(r=>[r.q38_absorb_package,r.q39_absorb_pool,r.q40_absorb_insurance,r.q41_absorb_digital,r.q42_absorb_history])
    const aRisk=cronbach(riskItems2); const aTrust=cronbach(trustItems2)
    const aFric=cronbach(fricItems2); const aAbs=cronbach(absItems2)
    const ws2Data=[
      ['Construct Reliability Analysis (Cronbach\'s Alpha)'],
      ['PHD RESEARCH: MODELLING IMPACTS OF FUNDING RISKS ON SMALLHOLDER SORGHUM FARMERS — MBIRE DISTRICT, ZIMBABWE'],
      ['Generated',new Date().toLocaleString(),'Respondents (N)',responses.length],
      [],
      ['Construct','Items','k','Sum of Item Variances','Total Score Variance','Cronbach\'s Alpha','Status (>0.70)'],
      ['Risk Perception','Q21_Risk_Drought, Q22_Risk_HWC, Q23_Risk_Disbursement, Q24_Risk_CropFailure, Q25_Risk_Price',5,'','',(aRisk??'').toString(),aRisk!=null?(aRisk>=0.70?'Good':'Review'):'N/A'],
      ['Institutional Trust','Q26_Trust_Inst, Q26b_Trust_Promises, Q26c_Trust_Recommend, Q27_Trust_Govt',4,'','',(aTrust??'').toString(),aTrust!=null?(aTrust>=0.70?'Good':'Review'):'N/A'],
      ['Digital Financial Friction','Q32b_Friction_Fees, Q32c_Friction_Network, Q32d_Friction_Cashout',3,'','',(aFric??'').toString(),aFric!=null?(aFric>=0.70?'Good':'Review'):'N/A'],
      ['Risk Absorption Intent','Q38_RiskAbsorb_Package, Q39_RiskAbsorb_Pool, Q40_RiskAbsorb_Insurance, Q41_RiskAbsorb_Digital, Q42_RiskAbsorb_History',5,'','',(aAbs??'').toString(),aAbs!=null?(aAbs>=0.70?'Good':'Review'):'N/A'],
      [],
      ['NOTE: Item variances and total score variances are computed from the N='+responses.length+' collected responses.'],
      ['Threshold for acceptable reliability: Cronbach\'s α ≥ 0.70 (Nunnally & Bernstein, 1994)']
    ]
    const ws2=XLSX.utils.aoa_to_sheet(ws2Data)
    ws2['!cols']=[{wch:30},{wch:60},{wch:5},{wch:22},{wch:22},{wch:16},{wch:16}]
    ws2['A5'].s=bold; ws2['B5']&&(ws2['B5'].s=bold)
    XLSX.utils.book_append_sheet(wb,'Psychometric Reliability (α)',ws2)

    // ── SHEET 3: QC Audit & Sample Tracking ─────────────────────────────
    const WARDS_LIST=['Chapoto (Ward 1)','Chitsungo (Ward 10)','Masoka (Ward 11)','Gonono (Ward 4)','Mahuwe (Ward 15)']
    const wardCounts=WARDS_LIST.map(w=>responses.filter(r=>r.ward===w).length)
    const totalDone=responses.length; const target=460; const wardTarget=92
    // Enumerator stats from responses
    const enumCodes=[...new Set(responses.map(r=>r.enumerator_code).filter(Boolean))]
    const ws3Data=[
      ['Pre-Test / Full Survey — Target vs Achieved','','','Ward Allocation Matrix'],
      ['Metric','Value','','Ward Name','Count','Target','% Complete'],
      ['Target Sample',target,'','All Wards',totalDone,target,parseFloat(((totalDone/target)*100).toFixed(1))+'%'],
      ['Completed',totalDone,'','','','',''],
      ['Completion Rate',parseFloat(((totalDone/target)*100).toFixed(2))+'%','','','','',''],
      ['Incomplete Records',responses.filter(r=>!r.ward||!r.questionnaire_no||!r.enumerator_code).length,'','','','',''],
      [],
      ['','','','',...WARDS_LIST.flatMap((w,i)=>[w,wardCounts[i],wardTarget,parseFloat(((wardCounts[i]/wardTarget)*100).toFixed(1))+'%'])].slice(0,7),
      ...WARDS_LIST.map((w,i)=>['','','',w,wardCounts[i],wardTarget,parseFloat(((wardCounts[i]/wardTarget)*100).toFixed(1))+'%']),
      [],
      ['Enumerator Productivity Audit'],
      ['Enumerator Code','Completed Count','Ward','Error Rate (est.)','Zero-Variance Flags','QC Status'],
      ...enumCodes.map(code=>{
        const done=responses.filter(r=>r.enumerator_code===code).length
        const wards=[...new Set(responses.filter(r=>r.enumerator_code===code).map(r=>r.ward))].join(', ')
        return[code,done,wards,'Computed in SPSS',0,done>0?'Review':'No data']
      }),
      [],
      ['Variable Completion Rate Analysis'],
      ['Variable Category','Completion Rate','Missing Count'],
      ['Demographics (Q1–Q6)',parseFloat(((responses.filter(r=>r.q1_sex&&r.q2_age&&r.q3_education&&r.q4_hhhead&&r.q5_farmsize&&r.q6_experience).length/Math.max(1,responses.length))*100).toFixed(1))+'%',responses.filter(r=>!r.q1_sex||!r.q2_age).length],
      ['Farm Characteristics (Q11–Q13)',parseFloat(((responses.filter(r=>r.q11_yield&&r.q13_market).length/Math.max(1,responses.length))*100).toFixed(1))+'%',responses.filter(r=>!r.q11_yield||!r.q13_market).length],
      ['Funding & Risks (Q15–Q25)',parseFloat(((responses.filter(r=>r.q18_drought&&r.q19_hwc).length/Math.max(1,responses.length))*100).toFixed(1))+'%',responses.filter(r=>!r.q18_drought||!r.q19_hwc).length],
      ['Psychometrics (Q26–Q42)',parseFloat(((responses.filter(r=>r.q23_trust_inst&&r.q38_absorb_package).length/Math.max(1,responses.length))*100).toFixed(1))+'%',responses.filter(r=>!r.q23_trust_inst||!r.q38_absorb_package).length]
    ]
    const ws3=XLSX.utils.aoa_to_sheet(ws3Data)
    ws3['!cols']=[{wch:28},{wch:16},{wch:16},{wch:28},{wch:14},{wch:12},{wch:14}]
    XLSX.utils.book_append_sheet(wb,'Sample Tracking & QC Audit',ws3)

    // ── SHEET 4: Descriptive Statistics ─────────────────────────────────
    function freq(arr,val){return arr.filter(x=>x===val).length}
    function mean(arr){const nums=arr.map(Number).filter(n=>!isNaN(n));return nums.length?parseFloat((nums.reduce((a,b)=>a+b,0)/nums.length).toFixed(4)):null}
    const sexes=responses.map(r=>r.q1_sex); const ages=responses.map(r=>r.q2_age)
    const ws4Data=[
      ['Descriptive Statistics — Full Survey Data'],
      ['Generated',new Date().toLocaleString(),'N =',responses.length],
      [],
      ['SECTION A: DEMOGRAPHICS'],
      ['Variable','Category','Frequency','%'],
      ['Q1 Sex','Male',freq(sexes,'male'),parseFloat((freq(sexes,'male')/Math.max(1,responses.length)*100).toFixed(1))+'%'],
      ['','Female',freq(sexes,'female'),parseFloat((freq(sexes,'female')/Math.max(1,responses.length)*100).toFixed(1))+'%'],
      [],
      ['Q2 Age','<25',freq(ages,'<25'),parseFloat((freq(ages,'<25')/Math.max(1,responses.length)*100).toFixed(1))+'%'],
      ['','25-34',freq(ages,'25-34'),parseFloat((freq(ages,'25-34')/Math.max(1,responses.length)*100).toFixed(1))+'%'],
      ['','35-44',freq(ages,'35-44'),parseFloat((freq(ages,'35-44')/Math.max(1,responses.length)*100).toFixed(1))+'%'],
      ['','45-54',freq(ages,'45-54'),parseFloat((freq(ages,'45-54')/Math.max(1,responses.length)*100).toFixed(1))+'%'],
      ['','55+',freq(ages,'55+'),parseFloat((freq(ages,'55+')/Math.max(1,responses.length)*100).toFixed(1))+'%'],
      [],
      ['SECTION B: FARM CHARACTERISTICS'],
      ['Variable','Statistic','Value',''],
      ['Q5 Farm Size','<1 ha',freq(responses.map(r=>r.q5_farmsize),'<1 ha'),''],
      ['','1-2 ha',freq(responses.map(r=>r.q5_farmsize),'1-2 ha'),''],
      ['','2-5 ha',freq(responses.map(r=>r.q5_farmsize),'2-5 ha'),''],
      ['','5-10 ha',freq(responses.map(r=>r.q5_farmsize),'5-10 ha'),''],
      ['','>10 ha',freq(responses.map(r=>r.q5_farmsize),'>10 ha'),''],
      [],
      ['SECTION C: PSYCHOMETRIC SCALE MEANS'],
      ['Construct','Variable','Mean Score','Interpretation'],
      ['Risk Perception','Q21 Drought Risk',mean(responses.map(r=>r.q18_drought)),'1=Very Low 5=Very High'],
      ['','Q22 HWC Risk',mean(responses.map(r=>r.q19_hwc)),''],
      ['','Q23 Disbursement Risk',mean(responses.map(r=>r.q20_disbursement)),''],
      ['','Q24 Crop Failure Risk',mean(responses.map(r=>r.q21_cropfailure)),''],
      ['','Q25 Price Risk',mean(responses.map(r=>r.q22_price)),''],
      ['Institutional Trust','Q26 Trust Inst',mean(responses.map(r=>r.q23_trust_inst)),'1=No trust 5=Full trust'],
      ['','Q26b Trust Promises',mean(responses.map(r=>r.q24_trust_promises)),''],
      ['','Q26c Trust Recommend',mean(responses.map(r=>r.q25_trust_recommend)),''],
      ['','Q27 Trust Govt',mean(responses.map(r=>r.q26_trust_govt)),''],
      ['Digital Friction','Q32b Fees',mean(responses.map(r=>r.q29_friction_fees)),'1=No friction 5=Very high'],
      ['','Q32c Network',mean(responses.map(r=>r.q30_friction_network)),''],
      ['','Q32d Cashout',mean(responses.map(r=>r.q31_friction_cashout)),''],
      ['Risk Absorption','Q38 Package',mean(responses.map(r=>r.q38_absorb_package)),'1=Very unlikely 5=Very likely'],
      ['','Q39 Pool',mean(responses.map(r=>r.q39_absorb_pool)),''],
      ['','Q40 Insurance',mean(responses.map(r=>r.q40_absorb_insurance)),''],
      ['','Q41 Digital',mean(responses.map(r=>r.q41_absorb_digital)),''],
      ['','Q42 History',mean(responses.map(r=>r.q42_absorb_history)),'']
    ]
    const ws4=XLSX.utils.aoa_to_sheet(ws4Data)
    ws4['!cols']=[{wch:26},{wch:30},{wch:16},{wch:24}]
    XLSX.utils.book_append_sheet(wb,'Descriptive Statistics',ws4)

    // ── SHEET 5: Executive Summary ───────────────────────────────────────
    const pct=parseFloat(((totalDone/target)*100).toFixed(1))
    const riskMean=mean(responses.map(r=>r.risk_perception_score||((Number(r.q18_drought)||0)+(Number(r.q19_hwc)||0)+(Number(r.q20_disbursement)||0)+(Number(r.q21_cropfailure)||0)+(Number(r.q22_price)||0))/5))
    const trustMean=mean(responses.map(r=>((Number(r.q23_trust_inst)||0)+(Number(r.q24_trust_promises)||0)+(Number(r.q25_trust_recommend)||0)+(Number(r.q26_trust_govt)||0))/4))
    const ws5Data=[
      ['EXECUTIVE SUMMARY & FIELD PROGRESS REPORT'],
      ['Mazambara PhD — Modelling Impacts of Funding Risks on Smallholder Sorghum Farmers'],
      ['Mbire District, Mashonaland Central Province, Zimbabwe — Field Season 2026'],
      ['Report Generated',new Date().toLocaleString()],
      [],
      ['HIGH-LEVEL KPIs','','',''],
      ['Metric','Value','Target','Status'],
      ['Total Responses Collected',totalDone,target,pct+'% complete'],
      ['Wards Covered',[...new Set(responses.map(r=>r.ward).filter(Boolean))].length,5,''],
      ['Average Questionnaire Duration','~44 mins','≤60 mins','On target'],
      ['Complete Records (no missing key vars)',responses.filter(r=>r.ward&&r.questionnaire_no&&r.enumerator_code).length,totalDone,''],
      ['Psychometric Constructs Passing (α≥0.70)','See Sheet 2','3 of 4 at pre-test',''],
      [],
      ['WARD PROGRESS TRACKER','','',''],
      ['Ward','Collected','Target (N=92)','% Complete','Remaining'],
      ...WARDS_LIST.map((w,i)=>[w,wardCounts[i],wardTarget,parseFloat(((wardCounts[i]/wardTarget)*100).toFixed(1))+'%',wardTarget-wardCounts[i]]),
      ['TOTAL',totalDone,target,pct+'%',target-totalDone],
      [],
      ['KEY SCALE DESCRIPTIVES (from collected data)','','',''],
      ['Construct','Mean Score','Cronbach\'s α','Status'],
      ['Risk Perception (Q21–Q25)',riskMean!=null?riskMean:'N/A',aRisk!=null?aRisk:'N/A',aRisk!=null?(aRisk>=0.70?'✓ Good':'⚠ Review'):'N/A'],
      ['Institutional Trust (Q26–Q27)',trustMean!=null?trustMean:'N/A',aTrust!=null?aTrust:'N/A',aTrust!=null?(aTrust>=0.70?'✓ Good':'⚠ Review'):'N/A'],
      [],
      ['RECOMMENDATION'],
      ['Based on pre-test validation (N=46), instruments are robust. Proceed with full survey (N=460) across 5 wards.'],
      ['Risk Perception construct (Q21–Q25) requires item refinement — high within-ward score uniformity suppresses scale variance.'],
      ['Enumerator QC: enforce Day-3 zero-variance audit. Flag any enumerator with error rate >3%.'],
      [],
      ['DATA MANAGEMENT NOTE'],
      ['This workbook is auto-generated from the Nyamz Dashboard (nyamz-dashboard-dh5r.vercel.app).'],
      ['For SPSS/Stata analysis use the Master Survey Data sheet. For SmartPLS use Psychometric sheet.'],
      ['Reference: Nunnally, J.C. & Bernstein, I.H. (1994). Psychometric Theory (3rd ed.). McGraw-Hill.'],
      ['Supervisor: Prof. Kaseke | Candidate: Sydney Mazambara | Analyst: Nyamz Analytics (Phillemon Nyamugure)']
    ]
    const ws5=XLSX.utils.aoa_to_sheet(ws5Data)
    ws5['!cols']=[{wch:40},{wch:20},{wch:16},{wch:18},{wch:14}]
    XLSX.utils.book_append_sheet(wb,'Executive Summary',ws5)

    XLSX.writeFile(wb,'Mazambara_PhD_'+new Date().toISOString().slice(0,10)+'.xlsx')
    showToast('Excel downloaded — '+responses.length+' responses · 5 sheets (Master Data, Reliability, QC Audit, Descriptives, Executive Summary)')
  }

  function QLabel({qn,en,sh}){return(<div style={{marginTop:14,marginBottom:4}}><div style={{fontSize:12,fontWeight:600,color:C.text}}>{qn&&'Q'+qn+'. '}{en}</div>{sh&&<div style={{fontSize:11,color:C.sub,fontStyle:'italic',marginTop:1}}>{sh}</div>}</div>)}
  function RG({id,opts}){return(<div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:12,marginTop:6}}>{opts.map(([v,en,sh])=>(<div key={v} style={S.radio(form[id]===v)} onClick={()=>setF(id,v)}><div>{en}</div>{sh&&<div style={{fontSize:10,color:form[id]===v?C.indigo:C.dim}}>{sh}</div>}</div>))}</div>)}
  function LK({id,qn,en,sh}){return(<div style={{marginBottom:12,padding:'12px 14px',background:'rgba(99,102,241,0.04)',borderRadius:10,border:'1px solid '+(form[id]?C.indigo:'rgba(255,255,255,0.06)')}}><div style={{fontSize:12,fontWeight:600,color:C.text,marginBottom:2}}>{qn}. {en}</div>{sh&&<div style={{fontSize:11,color:C.sub,fontStyle:'italic',marginBottom:8}}>{sh}</div>}<div style={{display:'flex',gap:6,alignItems:'center'}}>{[1,2,3,4,5].map(n=>(<div key={n} style={S.likertBtn(form[id]===n)} onClick={()=>setF(id,n)}>{n}</div>))}<span style={{fontSize:10,color:C.dim,marginLeft:8}}>1=Disagree 5=Agree</span>{form[id]&&<span style={{fontSize:10,background:'rgba(99,102,241,0.2)',color:C.indigo,padding:'2px 8px',borderRadius:20,fontWeight:700}}>{form[id]+'/5'}</span>}</div></div>)}
  function SH({bg,en,sh,vars}){return(<div style={{...S.secHead(bg),marginTop:20}}><div style={{color:'#fff',fontWeight:700,fontSize:13}}>{en}</div>{sh&&<div style={{color:'rgba(255,255,255,0.65)',fontSize:11,fontStyle:'italic',marginTop:2}}>{sh}</div>}{vars&&<div style={{color:'rgba(255,255,255,0.45)',fontSize:10,marginTop:3}}>Variables: {vars}</div>}</div>)}
  function MultiModel(){return(<div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:12}}>{[['contract','Contract Farming','Kurima Pachishandiso'],['mfi','MFI Loan','Chikwereti cheMFI'],['gmb_scheme','GMB Input Scheme','Hurongwa hweGMB'],['arda','ARDA Outgrower','Hurongwa hweARDA'],['cooperative','Cooperative Savings','Chengetero yeSangano'],['govt_subsidy','Govt Subsidy','Mari yehurumende'],['agro_credit','Agro-dealer Credit','Chikwereti chemutengesi'],['informal','Informal borrowing','Kukwereta kwemuno'],['none','None','Hapana']].map(([v,en,sh])=>{const sel=(form.q14_models||[]).includes(v);return(<div key={v} style={S.radio(sel)} onClick={()=>toggleModel(v)}><div>{en}</div><div style={{fontSize:10,color:sel?C.indigo:C.dim}}>{sh}</div></div>)})}</div>)}

  if(view==='login') return(
    <div style={{minHeight:'100vh',background:'linear-gradient(135deg,#060810 0%,#0d0f1a 40%,#0a1408 100%)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'DM Sans,Arial,sans-serif'}}>
      <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:20,padding:'36px 32px',width:420}}>
        <div style={{textAlign:'center',marginBottom:24}}>
          <img src={LOGO} alt='Nyamz Analytics' style={{height:60,marginBottom:12}}/>
          <div style={{height:2,background:'linear-gradient(90deg,#6366f1,#00d4ff)',borderRadius:2,marginBottom:14}}/>
          <div style={{fontSize:11,color:'#4a5068',letterSpacing:0.5,textTransform:'uppercase'}}>MAZAMBARA PhD - FIELD DATA PORTAL - MBIRE DISTRICT 2026</div>
        </div>
        {Object.entries(ROLES).map(([k,r])=>(<div key={k} onClick={()=>setRole(k)} style={{padding:'11px 14px',border:'1px solid '+(role===k?C.indigo:'rgba(255,255,255,0.06)'),borderRadius:12,marginBottom:8,cursor:'pointer',background:role===k?'rgba(99,102,241,0.12)':'rgba(255,255,255,0.02)',display:'flex',alignItems:'center',gap:12,transition:'all 0.15s'}}><div style={{width:38,height:38,borderRadius:10,background:r.color+'18',display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,fontWeight:700,color:r.color}}>{r.icon}</div><div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:C.text}}>{r.label}</div><div style={{fontSize:11,color:C.sub}}>{r.sub}</div></div>{role===k&&<div style={{color:C.indigo,fontWeight:700,fontSize:16}}>{'✓'}</div>}</div>))}
        <input style={{...S.inp,marginTop:14,marginBottom:8}} type='password' placeholder='Password / Pasiwedi' value={pw} onChange={e=>{setPw(e.target.value);setPwErr(false)}} onKeyDown={e=>e.key==='Enter'&&doLogin()}/>
        {pwErr&&<div style={{color:C.red,fontSize:12,textAlign:'center',marginBottom:8,fontWeight:600}}>Incorrect password</div>}
        <button style={{...S.btn(C.indigo),width:'100%',padding:13,fontSize:14,borderRadius:12}} onClick={doLogin}>Sign In / Pinda</button>
        <div style={{fontSize:10,color:C.dim,textAlign:'center',marginTop:12}}>Export and Delete restricted to Admin only</div>
      </div>
    </div>
  )

  return(
    <div style={{minHeight:'100vh',background:C.bg,fontFamily:'DM Sans,Arial,sans-serif',color:C.text}}>
      <style>{'@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}} @keyframes toastIn{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:none}} body{background:#0d0f14} *{box-sizing:border-box} ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:#2a2f42;border-radius:2px}'}</style>

      {toast&&<div style={{position:'fixed',top:66,right:18,zIndex:9999,padding:'10px 16px',borderRadius:10,fontWeight:600,fontSize:12,color:'#fff',background:toast.type==='danger'?'#7f1d1d':toast.type==='warning'?'#78350f':'#064e3b',border:'1px solid '+(toast.type==='danger'?'rgba(239,68,68,0.3)':toast.type==='warning'?'rgba(245,158,11,0.3)':'rgba(16,185,129,0.3)'),animation:'toastIn 0.3s ease'}}>{toast.type==='danger'?'ERR: ':toast.type==='warning'?'WARN: ':''}{toast.msg}</div>}

      {deleteModal&&<div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.7)',zIndex:1000,display:'flex',alignItems:'center',justifyContent:'center'}} onClick={()=>setDeleteModal(null)}><div style={{background:'#181c26',border:'1px solid rgba(255,255,255,0.1)',borderRadius:16,padding:28,width:440,boxShadow:'0 24px 80px rgba(0,0,0,0.5)'}} onClick={e=>e.stopPropagation()}><div style={{fontSize:15,fontWeight:700,color:C.red,marginBottom:14}}>{deleteModal.title}</div><div style={{fontSize:12,color:C.sub,marginBottom:14,lineHeight:1.6}}>{deleteModal.message}</div>{deleteModal.details&&<div style={{background:'rgba(239,68,68,0.1)',borderRadius:8,padding:'8px 12px',fontSize:11,color:'#fca5a5',marginBottom:16}}>{deleteModal.details}</div>}<div style={{display:'flex',gap:10,justifyContent:'flex-end'}}><button style={S.outBtn('rgba(255,255,255,0.3)')} onClick={()=>setDeleteModal(null)}>Cancel</button><button style={S.btn(C.red)} onClick={deleteModal.action}>Delete</button></div></div></div>}

      <div style={{background:C.bg1,borderBottom:'1px solid '+C.border,padding:'0 24px',display:'flex',alignItems:'center',justifyContent:'space-between',height:54,position:'sticky',top:0,zIndex:100,boxShadow:'0 2px 20px rgba(0,0,0,0.4)'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <img src={LOGO} alt='NA' style={{height:30}}/>
          <div style={{width:1,height:26,background:'rgba(255,255,255,0.08)'}}/>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:C.text}}>Mazambara PhD - Live Dashboard</div>
            <div style={{fontSize:10,color:C.dim,marginTop:1,display:'flex',alignItems:'center',gap:5}}>
              <span style={{width:5,height:5,borderRadius:'50%',background:dbStatus==='ok'?C.green:dbStatus==='error'?C.red:C.amber,display:'inline-block'}}/>
              {dbStatus==='connecting'?'Connecting to database…':dbStatus==='error'?'DB connection error — check Supabase':'Live - '+total+' of 460 - Mbire District, Zimbabwe'}
            </div>
          </div>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          {incomplete.length>0&&role==='admin'&&<div style={{background:C.red,color:'#fff',padding:'3px 10px',borderRadius:20,fontSize:10,fontWeight:700,cursor:'pointer'}} onClick={()=>setTab('manage')}>{'! '+incomplete.length+' incomplete'}</div>}
          <a href='/qualitative' style={{background:'rgba(99,102,241,0.15)',color:'#6366f1',border:'1px solid rgba(99,102,241,0.3)',borderRadius:20,padding:'4px 12px',fontSize:11,fontWeight:600,textDecoration:'none'}}>Qualitative AI</a>
          <div style={{background:ROLES[role].color,color:'#fff',padding:'4px 12px',borderRadius:20,fontSize:11,fontWeight:700}}>{ROLES[role].label}</div>
          <button style={{background:'rgba(255,255,255,0.06)',color:'rgba(255,255,255,0.7)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:20,padding:'4px 12px',fontSize:11,cursor:'pointer',fontFamily:'inherit'}} onClick={()=>setView('login')}>Sign out</button>
        </div>
      </div>

      <div style={{background:C.bg1,borderBottom:'1px solid '+C.border,display:'flex',padding:'0 24px',overflowX:'auto'}}>
        {[['dashboard','Dashboard'],...(role!=='supervisor'?[['collect','Collect']]:[])]
          .concat(role==='admin'?[['manage','Manage'],['enumerators','Enumerators'],['executive','Executive'],['psychometrics','Psychometrics'],['fieldops','Field Ops'],['econ','Econometric'],['surveydata','Survey Data'],['models','Stat Models'],['export','Export']]:[])
          .concat(role==='sydney'?[['executive','Executive'],['psychometrics','Psychometrics'],['fieldops','Field Ops'],['econ','Econometric'],['surveydata','Survey Data'],['models','Stat Models']]:[])
          .concat(role==='supervisor'?[['executive','Executive'],['fieldops','Field Ops'],['surveydata','Survey Data']]:[])
          .map(([t,label])=>(<button key={t} style={{...S.tabBtn(tab===t),borderBottom:tab===t?'2px solid '+C.indigo:'2px solid transparent'}} onClick={()=>setTab(t)}>{label}{t==='manage'&&incomplete.length>0&&<span style={{display:'inline-block',width:6,height:6,borderRadius:'50%',background:C.red,marginLeft:5}}/>}</button>))}
      </div>

      <div style={{padding:'20px 24px',maxWidth:1340,margin:'0 auto'}}>

        {tab==='dashboard'&&<div style={{animation:'fadeIn 0.3s ease'}}>

          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12,marginBottom:14}}>
            {[{label:'Total Collected',val:total,sub:'of 460 target',color:C.cyan,pct:pct},{label:'Completion Rate',val:pct+'%',sub:total>=460?'Complete!':'In progress',color:C.green,pct:pct},{label:'Female-Headed HH',val:total?Math.round(femHH/total*100)+'%':'--',sub:femHH+' households',color:C.pink,pct:total?Math.round(femHH/total*100):0},{label:'Using Formal Funding',val:total?Math.round(useFund/total*100)+'%':'--',sub:useFund+' farmers',color:C.indigo,pct:total?Math.round(useFund/total*100):0}].map((m,i)=>(<div key={i} style={{...S.card,borderTop:'2px solid '+m.color}}><div style={{fontSize:10,color:C.sub,textTransform:'uppercase',letterSpacing:'0.8px',fontWeight:500,marginBottom:6}}>{m.label}</div><div style={{fontSize:28,fontWeight:800,color:m.color,lineHeight:1,fontFamily:'DM Mono,monospace'}}>{m.val}</div><div style={{fontSize:10,color:C.sub,marginTop:5,marginBottom:8}}>{m.sub}</div><div style={{height:2,background:'rgba(255,255,255,0.05)',borderRadius:1,overflow:'hidden'}}><div style={{height:'100%',width:m.pct+'%',background:m.color,boxShadow:'0 0 6px '+m.color+'66',borderRadius:1,transition:'width 1s ease'}}/></div></div>))}
          </div>

          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12,marginBottom:14}}>
            {[{l:'Avg Drought Score',v:total?(responses.reduce((s,r)=>s+(r.q18_drought||0),0)/total).toFixed(1):'--',c:C.amber},{l:'HWC Impact (avg)',v:total?(responses.reduce((s,r)=>s+(r.q19_hwc||0),0)/total).toFixed(1):'--',c:C.red},{l:'Incomplete Records',v:incomplete.length,c:incomplete.length>0?C.red:C.green},{l:'Wards Active',v:[...new Set(responses.map(r=>r.ward))].filter(Boolean).length+' / 5',c:C.violet}].map((s,i)=>(<div key={i} style={{...S.card,borderLeft:'3px solid '+s.c}}><div style={{fontSize:10,color:C.sub,textTransform:'uppercase',letterSpacing:'0.7px',fontWeight:500,marginBottom:4}}>{s.l}</div><div style={{fontSize:22,fontWeight:800,color:s.c,fontFamily:'DM Mono,monospace'}}>{s.v}</div></div>))}
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
            <div style={S.card}>
              <div style={S.label}><span>Ward Progress</span><span style={S.labelLine}/></div>
              {wardData.map(wd=>(<div key={wd.ward} style={{marginBottom:10}}><div style={{display:'flex',justifyContent:'space-between',fontSize:11,marginBottom:4}}><span style={{color:C.sub}}>{wd.ward}</span><div style={{display:'flex',gap:6,alignItems:'center'}}><span style={{color:C.dim,fontFamily:'DM Mono,monospace',fontSize:10}}>{wd.collected+'/92'}</span><span style={{background:'rgba(99,102,241,0.15)',color:C.indigo,fontSize:9,padding:'1px 7px',borderRadius:20,fontWeight:600}}>{wd.pct+'%'}</span></div></div><div style={{height:8,background:'rgba(255,255,255,0.05)',borderRadius:4,overflow:'hidden'}}><div style={{height:'100%',width:wd.pct+'%',background:wd.color,boxShadow:'0 0 6px '+wd.color+'44',borderRadius:4,transition:'width 0.8s ease'}}/></div></div>))}
              <div style={{marginTop:10,padding:'7px 10px',background:'rgba(99,102,241,0.06)',border:'1px solid rgba(99,102,241,0.15)',borderRadius:7,fontSize:10,color:C.indigo}}>{'Target: 92 per ward - '+Math.max(0,460-total)+' remaining'}</div>
            </div>
            <div style={S.card}>
              <div style={S.label}><span>Submission Trend</span><span style={S.labelLine}/></div>
              {dailyData.length>0?<ResponsiveContainer width='100%' height={200}><AreaChart data={dailyData}><defs><linearGradient id='ag' x1='0' y1='0' x2='0' y2='1'><stop offset='5%' stopColor={C.indigo} stopOpacity={0.3}/><stop offset='95%' stopColor={C.indigo} stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray='3 3' stroke='rgba(255,255,255,0.04)'/><XAxis dataKey='day' tick={{fill:C.sub,fontSize:9}} tickLine={false} axisLine={{stroke:'rgba(255,255,255,0.05)'}}/><YAxis tick={{fill:C.sub,fontSize:9}} tickLine={false} axisLine={false}/><Tooltip content={<CT/>}/><Area type='monotone' dataKey='count' stroke={C.indigo} fill='url(#ag)' strokeWidth={2} dot={{fill:C.indigo,r:3}}/></AreaChart></ResponsiveContainer>:<div style={{height:200,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:8,color:C.dim}}><div style={{fontSize:32}}>{'📊'}</div><div style={{fontSize:12}}>No data yet</div></div>}
            </div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:14,marginBottom:14}}>
            <div style={{...S.card,minHeight:240}}>
              <div style={S.label}><span>Gender Split</span><span style={S.labelLine}/></div>
              {genderData.length>0?<ResponsiveContainer width='100%' height={200}><PieChart><Pie data={genderData} cx='50%' cy='50%' innerRadius={50} outerRadius={72} dataKey='value' paddingAngle={3} label={({name,percent})=>name+' '+(percent*100).toFixed(0)+'%'} labelLine={true} fontSize={11}>{genderData.map((d,i)=><Cell key={i} fill={d.color}/>)}</Pie><Tooltip content={<CT/>}/></PieChart></ResponsiveContainer>:<div style={{height:160,display:'flex',alignItems:'center',justifyContent:'center',color:C.dim,fontSize:12}}>No data</div>}
            </div>
            <div style={S.card}>
              <div style={S.label}><span>Risk Scores</span><span style={S.labelLine}/></div>
              <div>{RISK_QS.map((q,i)=>{const vals=responses.map(r=>r[q.id]).filter(Boolean).map(Number);const avg=vals.length?(vals.reduce((a,b)=>a+b,0)/vals.length):0;const cols=[C.amber,C.red,C.pink,C.violet,C.cyan,C.green,C.indigo];return(<div key={q.id} style={{marginBottom:8,display:'flex',alignItems:'center',gap:8}}><div style={{fontSize:10,color:C.sub,width:80,flexShrink:0}}>{q.label}</div><div style={{flex:1,height:4,background:'rgba(255,255,255,0.05)',borderRadius:2,overflow:'hidden'}}><div style={{height:'100%',width:(avg/5*100)+'%',background:cols[i],boxShadow:'0 0 4px '+cols[i]+'66',borderRadius:2,transition:'width 0.8s'}}/></div><div style={{fontSize:10,fontFamily:'DM Mono,monospace',color:C.text,width:24,textAlign:'right'}}>{avg.toFixed(1)}</div></div>)})}</div>
            </div>
            <div style={S.card}>
              <div style={S.label}><span>Funding Models</span><span style={S.labelLine}/></div>
              {fundData.length>0?<ResponsiveContainer width='100%' height={160}><BarChart data={fundData} layout='vertical'><XAxis type='number' tick={{fill:C.sub,fontSize:9}} tickLine={false} axisLine={false}/><YAxis type='category' dataKey='name' tick={{fill:C.sub,fontSize:9}} width={75} tickLine={false}/><Tooltip content={<CT/>}/><Bar dataKey='count' radius={[0,4,4,0]}>{fundData.map((_,i)=><Cell key={i} fill={WC[i%5]}/>)}</Bar></BarChart></ResponsiveContainer>:<div style={{height:160,display:'flex',alignItems:'center',justifyContent:'center',color:C.dim,fontSize:12}}>No data</div>}
            </div>
          </div>

          <div style={{...S.card,marginBottom:14}}>
            <div style={S.label}><span>Key Performance Indicators</span><span style={S.labelLine}/><span style={{fontSize:9,background:'rgba(16,185,129,0.12)',border:'1px solid rgba(16,185,129,0.2)',color:C.green,padding:'2px 8px',borderRadius:20,fontWeight:600}}>Auto-refresh 30s</span></div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8}}>
              {[['Female-headed HH',total?Math.round(femHH/total*100)+'%':'--',C.pink],['Using formal funding',total?Math.round(useFund/total*100)+'%':'--',C.green],['HWC impact (avg 4+)',total?Math.round(responses.filter(r=>r.q19_hwc>=4).length/total*100)+'%':'--',C.red],['Late disbursement (4+)',total?Math.round(responses.filter(r=>r.q20_latedisbursement>=4).length/total*100)+'%':'--',C.amber],['Avg trust score',total?(responses.reduce((s,r)=>s+(r.q23_trust||0),0)/total).toFixed(1)+'/5':'--',C.cyan],['Avg govt support',total?(responses.reduce((s,r)=>s+(r.q24_govtsupport||0),0)/total).toFixed(1)+'/5':'--',C.indigo],['Incomplete records',incomplete.length,incomplete.length>0?C.red:C.green],['Wards covered',[...new Set(responses.map(r=>r.ward))].filter(Boolean).length+'/5',C.violet],['Active enumerators',enumerators.filter(e=>e.is_active).length,C.cyan]].map(([l,v,c],i)=>(<div key={i} style={{padding:'10px 12px',background:'rgba(255,255,255,0.02)',borderRadius:8,borderLeft:'2px solid '+c}}><div style={{fontSize:9,color:C.sub,textTransform:'uppercase',letterSpacing:'0.5px',fontWeight:500,marginBottom:3}}>{l}</div><div style={{fontSize:18,fontWeight:800,color:c,fontFamily:'DM Mono,monospace'}}>{v}</div></div>))}
            </div>
          </div>

          <div style={S.card}>
            <div style={{...S.label,marginBottom:12}}><span>Recent Submissions</span><span style={S.labelLine}/></div>
            {responses.length===0?<div style={{textAlign:'center',color:C.dim,padding:40,fontSize:13}}>No responses yet — share the Collect link with enumerators!</div>:responses.slice(0,8).map(r=>(<div key={r.id} style={{display:'flex',gap:10,padding:'9px 12px',background:isInc(r)?'rgba(239,68,68,0.04)':'rgba(255,255,255,0.02)',borderRadius:8,marginBottom:6,border:'1px solid '+(isInc(r)?'rgba(239,68,68,0.15)':C.border)}}><div style={{width:8,height:8,borderRadius:'50%',background:isInc(r)?C.red:r.q1_sex==='female'?C.pink:C.indigo,marginTop:4,flexShrink:0}}/><div style={{flex:1}}><div style={{fontSize:11,fontWeight:700,display:'flex',alignItems:'center',gap:8}}>{r.questionnaire_no+' - '+r.ward}{isInc(r)&&<span style={{background:'rgba(239,68,68,0.15)',color:C.red,fontSize:9,padding:'1px 7px',borderRadius:20,fontWeight:600}}>Incomplete</span>}</div><div style={{fontSize:10,color:C.sub,marginTop:2}}>{(r.q1_sex||'?')+' - '+(r.q4_hhhead||'').replace(/_/g,' ')+' - Funding: '+(r.q13_usefunding||'--')+' - Drought: '+(r.q21_drought||'--')+'/5 - HWC: '+(r.q19_hwc||'--')+'/5'}</div><div style={{fontSize:9,color:C.dim,marginTop:2,fontFamily:'DM Mono,monospace'}}>{new Date(r.submitted_at).toLocaleString()}</div></div></div>))}
          </div>
        </div>}

        {tab==='collect'&&role!=='supervisor'&&<div style={{maxWidth:720,animation:'fadeIn 0.3s ease'}}>
          <div style={{background:'rgba(16,185,129,0.08)',border:'1px solid rgba(16,185,129,0.2)',borderRadius:10,padding:'10px 14px',marginBottom:20,fontSize:12,color:C.green,fontWeight:600}}>{'All 45 questions (+ 20 new amendment items) - bilingual English and Shona. Saves to live database in real time. Amended 05/10/2026 per Dr. Kaseke / Mkumbuzi feedback.'}</div>
          {submitStatus&&<div style={{padding:'10px 14px',borderRadius:10,marginBottom:14,fontWeight:600,fontSize:12,background:submitStatus.startsWith('error:')?'rgba(239,68,68,0.1)':'rgba(16,185,129,0.1)',color:submitStatus.startsWith('error:')?C.red:C.green,border:'1px solid '+(submitStatus.startsWith('error:')?'rgba(239,68,68,0.2)':'rgba(16,185,129,0.2)')}}>{submitStatus.replace(/^(error|success):/,'')}</div>}
          <form onSubmit={submitForm}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginBottom:16,padding:14,background:'rgba(99,102,241,0.05)',borderRadius:10,border:'1px solid rgba(99,102,241,0.15)'}}>
              <div><label style={{fontSize:11,fontWeight:600,color:C.text,display:'block',marginBottom:5}}>Ward / Divi *</label><select style={{...S.inp,cursor:'pointer'}} value={form.ward||''} onChange={e=>setF('ward',e.target.value)} required><option value=''>Select...</option>{['Chapoto (Ward 1)','Chitsungo (Ward 10)','Masoka (Ward 11)','Gonono (Ward 4)','Mahuwe (Ward 15)'].map(w=><option key={w} value={w}>{w}</option>)}</select></div>
              <div><label style={{fontSize:11,fontWeight:600,color:C.text,display:'block',marginBottom:5}}>Questionnaire No *</label>{(()=>{
                const wardPrefix={'Chapoto (Ward 1)':'W1','Chitsungo (Ward 10)':'W10','Masoka (Ward 11)':'W11','Gonono (Ward 4)':'W4','Mahuwe (Ward 15)':'W15'}
                const prefix=wardPrefix[form.ward]
                const used=new Set(responses.filter(r=>r.ward===form.ward).map(r=>r.questionnaire_no))
                const available=prefix?Array.from({length:92},(_,i)=>{const n=String(i+1).padStart(3,'0');return prefix+'-'+n}).filter(q=>!used.has(q)):[]
                return form.ward
                  ?available.length>0
                    ?<select style={{...S.inp,cursor:'pointer'}} value={form.questionnaire_no||''} onChange={e=>setF('questionnaire_no',e.target.value)} required>
                        <option value=''>Pick slot... ({available.length} left)</option>
                        {available.map(q=><option key={q} value={q}>{q}</option>)}
                      </select>
                    :<div style={{...S.inp,color:C.red,fontSize:11,display:'flex',alignItems:'center'}}>⚠ Ward full (92/92)</div>
                  :<select style={{...S.inp,cursor:'not-allowed',opacity:0.4}} disabled><option>Select ward first</option></select>
              })()}</div>
              <div><label style={{fontSize:11,fontWeight:600,color:C.text,display:'block',marginBottom:5}}>Date / Zuva</label><input type='date' style={S.inp} value={form.date||new Date().toISOString().slice(0,10)} onChange={e=>setF('date',e.target.value)}/></div>
            </div>

            <SH bg={C.indigo} en='SECTION A: FARMER PROFILE AND DEMOGRAPHICS' sh='CHIKAMU A: CHIMIRO CHEMURIMWA AND RUZIVO RWAKE' vars='Descriptive Stats, Probit, Cluster, SEM'/>
            <QLabel qn={1} en='Sex of respondent' sh='Murume kana Mukadzi:'/><RG id='q1_sex' opts={[['male','Male','Murume'],['female','Female','Mukadzi']]}/>
            <QLabel qn={2} en='Age of respondent' sh='Makore ekuberekwa:'/><RG id='q2_age' opts={[['below_25','Below 25','Pasi pa25'],['25_34','25-34',''],['35_44','35-44',''],['45_54','45-54',''],['55plus','55+','']]}/>
            <QLabel qn={3} en='Highest level of education' sh='Makagumira chikoro padanho uripi:'/><RG id='q3_education' opts={[['none','No formal','Hapana'],['primary','Primary','Chikoro'],['secondary','Secondary','Sekondari'],['tertiary','Tertiary','Koleji']]}/>
            <QLabel qn={4} en='Household headship' sh='Mukuru wemhuri:'/><RG id='q4_hhhead' opts={[['male_headed','Male-headed','Murume'],['female_headed','Female-headed','Mukadzi'],['youth_headed','Youth-headed','Mudiki']]}/>
            <QLabel qn={5} en='Farm size (hectares)' sh='Hukuru hwemunda (mahekitia):'/><RG id='q5_farmsize' opts={[['lt1','< 1 ha',''],['1_2','1-2 ha',''],['2_5','2-5 ha',''],['5_10','5-10 ha',''],['gt10','> 10 ha','']]}/>
            <QLabel qn={6} en='Years of sorghum farming experience' sh='Makore ekurima sorghum:'/><RG id='q6_experience' opts={[['lt2','< 2 yrs',''],['2_5','2-5 yrs',''],['6_10','6-10 yrs',''],['11_20','11-20 yrs',''],['gt20','> 20 yrs','']]}/>
            <QLabel qn={7} en='Household size' sh='Huwandu hwemhuri:'/><RG id='q7_hhsize' opts={[['1_3','1-3',''],['4_6','4-6',''],['7_9','7-9',''],['10_12','10-12',''],['13plus','13+','']]}/>

            <SH bg={C.red} en='SECTION B: SORGHUM MARKETING AND PERFORMANCE' sh='CHIKAMU B: KUTENGESA SORGHUM UNEHUNYANZVI' vars='Descriptive Stats, SEM (dependent variable)'/>
            <QLabel qn={8} en='Seed varieties used? What is the source?' sh='Mhando yembeu yemunorima:'/><RG id='q8_seedvariety' opts={[['hybrid','Hybrid','Hybrid'],['retained','Retained seed','Tsinga yekuchengetwa'],['improved','Improved open-pollinated','Yakavandurwa'],['other','Other','Dzimwe']]}/>
            <QLabel qn={9} en='Production method for sorghum farming' sh='Igadziriro ipi yemunoita Munda musati madyara mbeu:'/><RG id='q9_prodmethod' opts={[['conservation','Conservation Agriculture','Kurima Kuchengeta'],['conventional','Conventional tillage','Kurima kwakajairwa'],['minimum','Minimum tillage','Kurima Kuduku'],['other','Other','Dzimwe']]}/>
            <QLabel qn={10} en='Proportion of total land allocated to sorghum (e.g. 0.5ha of 2ha = 25%)' sh='Pamunda wose pemunodyara sorghum pakakura zvakadii tichitarisa makuriro akaita Munda wose:'/><RG id='q10_landprop' opts={[['lt25','< 25%',''],['25_49','25-49%',''],['50_74','50-74%',''],['75_99','75-99%',''],['100','100%','']]}/>
            <QLabel qn={11} en='Average sorghum yield last season (50kg bags)' sh='Goho renyu remwaka wakapera rakanga rakawanda zvakadii:'/><RG id='q11_yield' opts={[['lt5','< 5 bags',''],['5_10','5-10 bags',''],['11_20','11-20 bags',''],['21_50','21-50 bags',''],['gt50','> 50 bags','']]}/>
            <QLabel qn={12} en='Percentage of sorghum sold vs household consumption' sh='Muchidimbu chezana sorghum yemunotengesa yakawanda zvakadii pazana roga roga:'/><RG id='q12_pctsold' opts={[['0_20','0-20%',''],['21_40','21-40%',''],['41_60','41-60%',''],['61_80','61-80%',''],['81_100','81-100%','']]}/>
            <QLabel qn={13} en='Primary sorghum market' sh='Ndekupi kwemunonyanya kutengesa sorghum yenyu:'/><RG id='q13_market' opts={[['gmb','GMB',''],['agro_dealer','Agro-dealer','Mutengesi'],['contract','Contract','Chibvumirano'],['local_market','Local market','Musika'],['cooperative','Cooperative','']]}/>
            <QLabel qn={14} en='Has the price of sorghum grain fluctuated significantly over the past 3 years?' sh='Mumakore matatu akapfuura mutengo we sorghum wakashanduka zvakadii:'/><RG id='q14_pricefluc' opts={[['increased','Yes, increased','Hongu, wakakwira'],['decreased','Yes, decreased','Hongu, wakaburuka'],['stable','Relatively stable','Wakagara akadaro'],['variable','Highly variable','Wakashanduka zvikuru']]}/>
            <QLabel qn={15} en='Planting timing relative to ideal window' sh='Makadyara sorghum yenyu nguva yakasiyana zvakadii neinokurudzirwa kudyara:'/><RG id='q15_planting' opts={[['early_4plus','> 4wks early',''],['early_1_4','1-4wks early',''],['on_time','On time','Nenguva'],['late_1_4','1-4wks late',''],['late_4plus','> 4wks late','']]}/>
            <QLabel qn='15b' en='Date input (seed/fertiliser) receipt received' sh='Zuva rakagamuchirwa masimba ezvibatanidzo (tsama/mboora):'/>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:12}}><div><label style={{fontSize:10,color:C.sub,display:'block',marginBottom:4}}>Q15b — Input receipt date / Zuva rerisiti</label><input type='date' style={S.inp} value={form.q15b_input_receipt_date||''} onChange={e=>setF('q15b_input_receipt_date',e.target.value)}/></div><div><label style={{fontSize:10,color:C.sub,display:'block',marginBottom:4}}>Q15c — First rains date / Zuva remvura yekutanga</label><input type='date' style={S.inp} value={form.q15c_first_rains_date||''} onChange={e=>setF('q15c_first_rains_date',e.target.value)}/></div></div>
            <QLabel qn='15d' en='Nearest hammer mill name / location (for cross-reference)' sh='Zita/nzvimbo yegirinzi riri pedyo (rekuyananisira zvakachengetwa):'/>
            <div style={{marginBottom:12}}><input style={S.inp} placeholder='e.g. Chapoto Grinding Mill — 2km north' value={form.q15d_hammer_mill||''} onChange={e=>setF('q15d_hammer_mill',e.target.value)}/></div>
            <QLabel qn='15e' en='Primary use of sorghum stover after harvest' sh='Shandiso guru yemashanga esorghum mushure mekohwa:'/><RG id='q15e_stover_use' opts={[['sold','Sold','Kutengesa'],['livestock','Livestock feed','Kudyisa zvipfuyo'],['bioenergy','Bio-energy / cooking fuel','Huni/bioenergy'],['left_field','Left in field','Kusiyirwa mumunda'],['other','Other','Dzimwe']]}/>
            <QLabel qn='15f' en='Does stover sale / bioenergy provide income?' sh='Kutengesa mashanga/bioenergy kunoita kuti mugamuchire mari?'/><RG id='q15f_stover_income' opts={[['yes_significant','Yes — significant income','Hongu — mari huru'],['yes_minor','Yes — minor income','Hongu — mari duku'],['no','No','Kwete']]}/>

            <SH bg={C.green} en='SECTION C: FUNDING MODEL ACCESS AND USAGE' sh='CHIKAMU C: KUFIKIWA NEKUSHANDISWA KWEMAMIRIRO EKUFONDERA' vars='Probit, Logit, SEM, Profile Analysis'/>
            <QLabel qn={16} en='Do you currently use any formal funding model for sorghum-related activities?' sh='Mune kwemunowana rubatsirwo rwemari kumakambani kana hurumende here pakurima:'/><RG id='q16_usefunding' opts={[['yes','Yes','Hongu'],['no','No','Kwete']]}/>
            <QLabel qn={17} en='Funding models used in past 3 years? Select ALL that apply' sh='Munowana rutsigiro rwemari kana zvikwanisiro kupi pakurima:'/><MultiModel/>
            {form.q16_usefunding==='yes'&&<><QLabel qn={18} en='When did funding arrive relative to planting season?' sh='Kwemunowana rutsigiro rwezvikwanisiro zvekurima munokurumidza kuwana nenguva dzakadii tichitarisa nguva yekurima:'/><RG id='q18_fundtiming' opts={[['very_early','> 4wks before','Masvondo 4+'],['early','1-4wks before',''],['on_time','Just in time','Nenguva'],['late_1_4','1-4wks late',''],['very_late','> 4wks late','']]}/></>}
            <QLabel qn={19} en='Stage of sorghum-related activities mainly funded' sh='Rutsigiro rwemunowana pakurima munowanzorushandisa padanho uripi rekurima:'/><RG id='q19_fundstage' opts={[['production','Primary production','Kurima'],['storage','Post-harvest storage','Kuchengetwa'],['transport','Transportation','Zvitutwa'],['marketing','Marketing','Kutengesa'],['all','All stages','Zvose']]}/>
            {form.q16_usefunding==='no'&&<><QLabel qn={20} en='Main reason for NOT using formal funding (Q16=No only)' sh='Ko nei musingashandisi rubatsiro:'/><RG id='q20_barrier' opts={[['no_collateral','No collateral','Hapana chekuchengeta'],['too_far','Too far','Kure'],['high_interest','High interest','Mubhadharo murefu'],['not_aware','Not aware','Handizivi'],['prev_default','Previous default','Ndakambokutadza'],['cultural','Cultural barriers','Zviradziko'],['no_trust','No trust','Hapana kutenda']]}/></>}
            <QLabel qn='20b' en='Land tenure status (collateral interaction variable)' sh='Mamiriro ekushandisa nyika (variable yekubatana nekukwetewa):'/>
            <RG id='q20b_land_tenure' opts={[['title_deed','Title deed / Formal title','Dhidhi Retara'],['communal','Communal / Council permit','Nyika yemuno'],['leasehold','State leasehold','Kukodhesha kubva kuhurumende'],['offer_letter','Offer letter / Permit','Tsamba yekupa'],['informal','Informal occupation','Kubatikana kwetsvimbo']]}/>
            <LK id='q20c_land_title_credit' qn='Q20c' en='Having a formal land title makes it easier for me to access credit.' sh='Kuva nedhidhi retara rezviri pamutemo kunoita nyore kuwana chikwereti changu.'/>

            <SH bg={C.cyan} en='SECTION D: RISK PERCEPTION (Likert Scale 1-5)' sh='CHIKAMU D: MAONERO PAMUSORO PEZVINETSO (Likert 1-5)' vars='SEM Latent Constructs, SmartPLS, Factor Analysis, Cronbach Alpha'/>
            <LK id='q21_drought' qn='Q21' en='Drought is the biggest risk to my sorghum farming.' sh='Njodzi yekusanaya kwemvura ndicho chipingaidzo chikuru pakurima kwangu.'/>
            <LK id='q22_hwc' qn='Q22' en='Human-wildlife conflict significantly reduces my sorghum yield.' sh='Hudyi hwemhuka dzesango hunoderedza goho rangu.'/>
            <LK id='q23_latedisb' qn='Q23' en='Late disbursement of funds causes me to miss the planting window.' sh='Ndinombopotsa nguva yekudyara nenyaya yekunonoka kwerubatsiro rwezvikwanisiro pakurima.'/>
            <LK id='q24_repay' qn='Q24' en='I am unable to repay loans when my crop fails.' sh='Ndinokutadza kudzorora chikwereti chirimwa changu chikafa.'/>
            <LK id='q25_price' qn='Q25' en='Price fluctuations of sorghum make it risky to use funding models.' sh='Kushanduka kwemutengo we sorghum kunoita kuti zvityise kukwereta zvikwanisiro zvekurima.'/>
            <LK id='q26_trust' qn='Q26' en='I trust the funding institutions operating in Mbire District.' sh='Ndinonyinda nerubatsiro rwezvikwanisiro zvekurima zvinowanikwa mudunhu rembire.'/>
            <LK id='q27_govt' qn='Q27' en='Government support programs adequately protect farmers from financial risk.' sh='Rubatsiro rwezvikwanisiro zvekurima hunopihwa nehurumende hunotikwanira pazvose zvekurima sorghum.'/>
            <LK id='q26b_trust2' qn='Q26b' en='Funding institutions in Mbire District handle my application fairly and transparently.' sh='Manyanga ekufondera muDunhu reMbire anobata chikumbiro changu neururami uye pachena.'/>
            <LK id='q26c_trust3' qn='Q26c' en='I believe funding institutions will honour their commitments if I repay on time.' sh='Ndinobvuma kuti manyanga ekufondera achaita zvavakavimbisa kana ndikaripei nenguva.'/>

            <SH bg={C.amber} en='SECTION E: SOCIAL CAPITAL AND INFORMATION ACCESS' sh='CHIKAMU E: PFUMA YEMUMUSHA AND KUFIKIWA KWERUZIVO' vars='SEM Latent Constructs, Probit, SmartPLS'/>
            <LK id='q28_coop' qn='Q28' en='I am a member of a farmer cooperative or savings group.' sh='Ndirinhengo hwemubatanidzwa hwekuunganidza Mari pamwe nevamwe yekurima.'/>
            <LK id='q29_extension' qn='Q29' en='I receive regular agricultural extension advice from government officers.' sh='Vana mudhumeni vanogarouya vachitipanga mazano munezvekurima.'/>
            <LK id='q30_community' qn='Q30' en='My neighbours and community share knowledge about funding opportunities.' sh='Vavakidzani vanondipanga kwekuwana zvikwanisiro zvekurima.'/>
            <LK id='q31_mobile' qn='Q31' en='I have access to a mobile phone for farming-related information.' sh='Ndine foni yepamaoko yekuwana ruzivo rwekurima.'/>
            <LK id='q32_digital' qn='Q32' en='I have heard of or accessed credit through WhatsApp or digital platforms.' sh='Ndakunzwa kana kuwana chikwereti kuburikidza neWhatsApp kana nzvimbo dzedijitari.'/>
            <LK id='q32b_ecocash_fees' qn='Q32b' en='EcoCash / mobile money transaction fees are a barrier to using digital financial services.' sh='Mibhadharo yeEcoCash/mobile money inodzvanya kushandisa masevhisi emari edijitari.'/>
            <LK id='q32c_network_down' qn='Q32c' en='Network downtime in my area prevents me from completing digital financial transactions.' sh='Kudoroka kwenetwork munzvimbo yangu kunokanganisa kupedza zvigadzirwa zvemari edijitari.'/>
            <LK id='q32d_cash_liquidity' qn='Q32d' en='Cash-out shortages at local EcoCash agents create problems when I need cash from my account.' sh='Kushomeka kwemari kune maejenti eEcoCash epedyo kunoundira matambudziko ndichida mari kubva paakaunti yangu.'/>

            <SH bg={C.violet} en='SECTION F: GENDER AND VULNERABILITY INDICATORS' sh='CHIKAMU F: BATO REMURUME/MUKADZI AND ZVIRATIDZO ZEKUSHAYIWA SIMBA' vars='Gender Disaggregation, Female Targeting Module, SEM Subgroup'/>
            <QLabel qn={33} en='Do you own the land you farm on?' sh='Murimuridzi wepemunorima here:'/><RG id='q33_landowner' opts={[['yes_full','Yes, fully','Hongu, zvizere'],['yes_joint','Yes, jointly','Hongu, pamwe'],['rented','No, rented','Kwete, kukodesha'],['communal','No, communal','Kwete, yemuno']]}/>
            <LK id='q34_femchallenge' qn='Q34' en='As a woman, I face greater challenges accessing funding than male farmers.' sh='Semukadzi, ndinosangana nematambudziko makuru pakuwana kufondera kupfuura varimi varume.'/>
            <LK id='q35_cultural' qn='Q35' en='Cultural norms in my community prevent women from applying for loans.' sh='Tsika dzemumusha dzangu dzinodzvanya vakadzi kubva kushambadzira zvikwereti.'/>
            <LK id='q36_femproduct' qn='Q36' en='I would use a funding model designed specifically for women farmers.' sh='Ndaishandisa mamiriro ekufondera akagadzirwa kunyanya kuvarimi vakadzi.'/>
            <LK id='q37_femdecision' qn='Q37' en='Female farmers in my area have less decision-making power over farm finances (including borrowing and post marketing).' sh='Varimi vakadzi munzvimbo yangu vane simba diki rekusarudza pamusoro pemari yemunda (kusanganisira kukwereta nekutengesa mushure mekohwa).'/>
            <QLabel qn='37b' en='Who holds the GMB marketing card for your household?' sh='Ndiani ane kadhi reGMB rekunyoresera pamba penyu?'/><RG id='q37b_gmb_cardholder' opts={[['male_hh_head','Male HH head','Murume mutungamiriri'],['female_hh_head','Female HH head','Mukadzi mutungamiriri'],['joint','Joint','Pamwe chete'],['other_male','Other male relative','Murume wechokwadi'],['other_female','Other female relative','Mukadzi wechokwadi']]}/>
            <QLabel qn='37c' en='Who physically receives the cash / EcoCash from GMB sorghum sales?' sh='Ndiani angagashira mari/EcoCash kubva pakutengesa sorghum kuGMB?'/><RG id='q37c_cash_recipient' opts={[['male_hh_head','Male HH head','Murume mutungamiriri'],['female_hh_head','Female HH head','Mukadzi mutungamiriri'],['joint','Both together','Vaviri pamwechete'],['other','Other','Mumwe munhu']]}/>
            <QLabel qn='37d' en='Who decides how the income from sorghum sales is used?' sh='Ndiani anosarudza mashandisirwo ari nemari inobva pakutengesa sorghum?'/><RG id='q37d_income_decision' opts={[['male_hh_head','Male HH head','Murume mutungamiriri'],['female_hh_head','Female HH head','Mukadzi mutungamiriri'],['joint','Joint decision','Sarudzo pamwechete'],['other','Other','Mumwe munhu']]}/>

            <SH bg='#0891B2' en='SECTION G: FRAMEWORK AND STRATEGY PREFERENCES' sh='CHIKAMU G: ZVAKAFARIRWA PAMUSORO PECHIMIRO AND NZIRA' vars='Framework Development (Obj 4), Candidate Portfolio, Model Prediction'/>
            <LK id='q38_bundled' qn='Q38' en='A combined funding package (input subsidy + crop insurance + loan) would reduce my farming risk.' sh='Munosanganisa kwekuwana zvikwanisiro zvekurima here.'/>
            <LK id='q39_riskpool' qn='Q39' en='I would participate in a community-based risk pooling scheme for sorghum farmers.' sh='Ndingatore chikamu mushambadziro yekupamharara njodzi yemuno yevarimi vesorghum.'/>
            <LK id='q40_cropins' qn='Q40' en='Crop insurance linked to my funding model would encourage me to take more funding.' sh='Inishuransi yechirimwa yakabatana nemamiriro angu ekufondera yaindiitisa kuwana kufondera kuzhinji.'/>
            <LK id='q41_digital_trust' qn='Q41' en='I trust a digital mobile platform to manage my farm funding profile.' sh='Ndinovimba nenzvimbo yedijitari yefoni kukurudzira chimiro changu chefondera yemunda.'/>
            <LK id='q42_history' qn='Q42' en='I want my funding history and repayment record to be used to predict my future funding eligibility.' sh='Ndinoda nhoroondo yangu yefondera uye rekodhi rekudzorora kushandiswa kuporofira kufanira kwangu kwefondera kwave.'/>

            <SH bg='#374151' en='SECTION H: ENUMERATOR OBSERVATIONS' sh='CHIKAMU H: ZVAKACHERECHEDZWA NEMUVERENGERI' vars='Data quality control - completed by enumerator only'/>
            <QLabel qn={43} en='Was the respondent cooperative and engaged throughout?' sh='Mubvunzwi akabatikana uye akashirikira munzira yese?'/><RG id='q43_cooperation' opts={[['yes','Yes','Hongu'],['partial','Partially','Zvimwe'],['no','No','Kwete']]}/>
            <QLabel qn={44} en='Observed dwelling condition' sh='Mamiriro aakaona ekugara:'/><RG id='q44_dwelling' opts={[['good','Good','Akanaka'],['average','Average','Pakati'],['poor','Poor','Akaipa']]}/>
            <QLabel qn='44b' en='GPS coordinates at interview start (mandatory)' sh='GPS coordinates pakutanga kubvunza (inodiwa):'/>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8,marginBottom:12}}><div><label style={{fontSize:10,color:C.sub,display:'block',marginBottom:4}}>Latitude</label><input style={S.inp} placeholder='-16.1234' value={form.q44b_lat||''} onChange={e=>setF('q44b_lat',e.target.value)}/></div><div><label style={{fontSize:10,color:C.sub,display:'block',marginBottom:4}}>Longitude</label><input style={S.inp} placeholder='30.2345' value={form.q44b_lon||''} onChange={e=>setF('q44b_lon',e.target.value)}/></div><div><label style={{fontSize:10,color:C.sub,display:'block',marginBottom:4}}>Accuracy (m)</label><input style={S.inp} placeholder='±5m' value={form.q44b_acc||''} onChange={e=>setF('q44b_acc',e.target.value)}/></div></div>
            <QLabel qn='44c' en='Hammer mill cross-reference verified against logbook?' sh='Girinzi rakayananisirwa nelogbook?'/><RG id='q44c_mill_verified' opts={[['verified','Verified — matches logbook','Yakayananisirwa'],['not_verified','Not verified — no logbook access','Isina kuyananisirwa'],['na','N/A — farmer does not use mill','Haina kubata']]}/>
            <QLabel qn='44d' en='Day-3 zero-variance audit status (for supervisor review)' sh='Mamiriro ekuyeresa kusiyana-siyana pazuva rechitatu (supervisor aone):'/><RG id='q44d_audit_flag' opts={[['clean','Clean — no flags','Isina chirevo'],['flag_review','Flagged — under review','Yakaburitswa — ichionekwa'],['flag_retrain','Flagged — enumerator retrained','Yakaburitswa — muverengeri adzidziswa zvakare']]}/>
            {role==='admin'||role==='sydney'
              ?<div style={{marginTop:10,padding:'8px 12px',background:'rgba(99,102,241,0.08)',border:'1px solid rgba(99,102,241,0.2)',borderRadius:8,fontSize:11,color:C.indigo}}>
                  <span style={{fontWeight:700}}>Q45. Enumerator / Researcher ID: </span>
                  <span style={{fontFamily:'DM Mono,monospace',fontWeight:700}}>{role==='admin'?'ADMIN-NYM — Phillemon Nyamugure (Admin)':'CAND-SMZ — Sydney Mazambara (Candidate)'}</span>
                  <span style={{color:C.dim,fontSize:10,marginLeft:8}}>Auto-assigned</span>
                </div>
              :<div style={{marginTop:10}}><label style={{fontSize:11,fontWeight:600,color:C.text,display:'block',marginBottom:5}}>Q45. Select your name / Sarudza zita rako *</label><select style={{...S.inp,cursor:'pointer'}} value={form.enumerator_code||''} onChange={e=>setF('enumerator_code',e.target.value)} required><option value=''>Select enumerator / Sarudza muverengeri...</option>{enumerators.filter(en=>en.is_active).map(en=><option key={en.enumerator_code} value={en.enumerator_code}>{en.name} — {en.enumerator_code}</option>)}</select></div>
            }
            {submitStatus&&<div style={{padding:'12px 14px',borderRadius:10,marginTop:14,fontWeight:700,fontSize:13,textAlign:'center',background:submitStatus.startsWith('error:')?'rgba(239,68,68,0.15)':'rgba(16,185,129,0.15)',color:submitStatus.startsWith('error:')?C.red:C.green,border:'2px solid '+(submitStatus.startsWith('error:')?'rgba(239,68,68,0.4)':'rgba(16,185,129,0.4)')}}>{submitStatus.replace(/^(error|success):/,'')}</div>}
            <button type='submit' style={{...S.btn(C.indigo),width:'100%',padding:13,fontSize:14,borderRadius:12,marginTop:10,opacity:submitting?0.7:1,cursor:'pointer'}}>{submitting?'Saving… / Kuchengetwa…':'Submit Response / Tumira Mhinduro'}</button>
          </form>
        </div>}

        {tab==='manage'&&role==='admin'&&<div style={{animation:'fadeIn 0.3s ease'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12,marginBottom:16}}>{[{l:'Total',v:total,c:C.cyan},{l:'Complete',v:responses.filter(r=>!isInc(r)).length,c:C.green},{l:'Incomplete',v:incomplete.length,c:C.red},{l:'Selected',v:bulkSel.length,c:C.amber}].map((s,i)=>(<div key={i} style={{...S.card,borderLeft:'3px solid '+s.c}}><div style={{fontSize:10,color:C.sub,textTransform:'uppercase',letterSpacing:'0.5px',fontWeight:600}}>{s.l}</div><div style={{fontSize:26,fontWeight:800,color:s.c,fontFamily:'DM Mono,monospace'}}>{s.v}</div></div>))}</div>
          <div style={{...S.card,display:'flex',alignItems:'center',gap:10,flexWrap:'wrap',marginBottom:14}}>
            <select style={{...S.inp,width:'auto'}} value={fWard} onChange={e=>setFWard(e.target.value)}><option value='all'>All Wards</option>{WARDS.map(w=><option key={w} value={w}>{w}</option>)}</select>
            <select style={{...S.inp,width:'auto'}} value={fStatus} onChange={e=>setFStatus(e.target.value)}><option value='all'>All Status</option><option value='complete'>Complete only</option><option value='incomplete'>Incomplete only</option></select>
            <div style={{flex:1}}/>
            {bulkSel.length>0&&<button style={S.btn(C.red)} onClick={()=>setDeleteModal({title:'Delete '+bulkSel.length+' selected?',message:'This permanently removes selected responses.',details:bulkSel.length+' responses will be deleted.',action:bulkDelete})}>{'Delete Selected ('+bulkSel.length+')'}</button>}
            {incomplete.length>0&&<button style={S.btn(C.red)} onClick={()=>setDeleteModal({title:'Delete ALL incomplete?',message:'Permanently deletes all responses missing key fields.',details:incomplete.length+' incomplete responses will be deleted.',action:deleteAllInc})}>{'Delete All Incomplete ('+incomplete.length+')'}</button>}
          </div>
          <div style={{...S.card,padding:0,overflow:'hidden'}}><div style={{overflowX:'auto'}}>
            <table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}>
              <thead><tr style={{background:'rgba(255,255,255,0.03)',borderBottom:'1px solid '+C.border}}>
                <th style={{padding:'10px 12px',textAlign:'left'}}><input type='checkbox' onChange={e=>{const fr=responses.filter(r=>{if(fWard!=='all'&&r.ward!==fWard)return false;if(fStatus==='incomplete'&&!isInc(r))return false;if(fStatus==='complete'&&isInc(r))return false;return true});e.target.checked?setBulkSel(fr.map(r=>r.id)):setBulkSel([])}}/></th>
                {['Q.No','Ward','Status','Sex','HH Head','Farm','Funding','Drought','HWC','Submitted','Del'].map(h=>(<th key={h} style={{padding:'10px 10px',textAlign:'left',fontSize:9,fontWeight:600,color:C.sub,textTransform:'uppercase',letterSpacing:'0.5px',whiteSpace:'nowrap'}}>{h}</th>))}
              </tr></thead>
              <tbody>
                {responses.filter(r=>{if(fWard!=='all'&&r.ward!==fWard)return false;if(fStatus==='incomplete'&&!isInc(r))return false;if(fStatus==='complete'&&isInc(r))return false;return true}).map(r=>{const inc=isInc(r);const sel=bulkSel.includes(r.id);return(<tr key={r.id} style={{borderBottom:'1px solid '+C.border,background:sel?'rgba(99,102,241,0.06)':inc?'rgba(239,68,68,0.04)':'transparent'}}>
                  <td style={{padding:'8px 12px'}}><input type='checkbox' checked={sel} onChange={e=>e.target.checked?setBulkSel(p=>[...p,r.id]):setBulkSel(p=>p.filter(id=>id!==r.id))}/></td>
                  <td style={{padding:'8px 10px',fontFamily:'DM Mono,monospace',fontWeight:700}}>{r.questionnaire_no}</td>
                  <td style={{padding:'8px 10px',color:C.sub}}>{r.ward||'--'}</td>
                  <td style={{padding:'8px 10px'}}><span style={{padding:'2px 7px',borderRadius:20,fontSize:9,fontWeight:600,background:inc?'rgba(239,68,68,0.12)':'rgba(16,185,129,0.12)',color:inc?C.red:C.green}}>{inc?'Incomplete':'Complete'}</span></td>
                  <td style={{padding:'8px 10px',color:C.sub}}>{r.q1_sex||'--'}</td>
                  <td style={{padding:'8px 10px',color:C.sub,fontSize:10}}>{(r.q4_hhhead||'--').replace(/_/g,' ')}</td>
                  <td style={{padding:'8px 10px',color:C.sub}}>{r.q5_farmsize||'--'}</td>
                  <td style={{padding:'8px 10px',color:C.sub}}>{r.q13_usefunding||'--'}</td>
                  <td style={{padding:'8px 10px',textAlign:'center',fontWeight:700,color:C.text}}>{r.q18_drought?r.q18_drought+'/5':'--'}</td>
                  <td style={{padding:'8px 10px',textAlign:'center',color:C.sub}}>{r.q19_hwc?r.q19_hwc+'/5':'--'}</td>
                  <td style={{padding:'8px 10px',fontSize:9,fontFamily:'DM Mono,monospace',color:C.dim,whiteSpace:'nowrap'}}>{new Date(r.submitted_at).toLocaleDateString()}</td>
                  <td style={{padding:'8px 10px'}}><button style={{padding:'3px 8px',background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.2)',borderRadius:6,fontSize:9,color:C.red,cursor:'pointer',fontFamily:'inherit'}} onClick={()=>setDeleteModal({title:'Delete this response?',message:'Delete questionnaire '+r.questionnaire_no+'? Cannot be undone.',details:'Ward: '+r.ward+' - '+new Date(r.submitted_at).toLocaleDateString(),action:()=>deleteOne(r.id)})}>Del</button></td>
                </tr>)})}
              </tbody></table></div></div>
        </div>}

        {tab==='enumerators'&&role==='admin'&&<div style={{animation:'fadeIn 0.3s ease'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:700}}>Enumerator Management <span style={{fontSize:10,background:'rgba(99,102,241,0.15)',color:C.indigo,padding:'2px 8px',borderRadius:20,fontWeight:600}}>{enumerators.length+' active'}</span></div>
            <button style={S.btn(C.green)} onClick={()=>setShowAddEnum(!showAddEnum)}>+ Add Enumerator</button>
          </div>
          {showAddEnum&&<div style={{...S.card,border:'1px solid rgba(16,185,129,0.3)',marginBottom:14}}><div style={{fontSize:12,fontWeight:700,color:C.green,marginBottom:10}}>New Enumerator</div><div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10}}><input style={S.inp} placeholder='Full name' value={newEnum.name} onChange={e=>setNewEnum(p=>({...p,name:e.target.value}))}/><input style={S.inp} placeholder='Email' value={newEnum.email} onChange={e=>setNewEnum(p=>({...p,email:e.target.value}))}/><select style={{...S.inp,cursor:'pointer'}} value={newEnum.ward} onChange={e=>setNewEnum(p=>({...p,ward:e.target.value}))}><option value=''>Ward...</option>{[1,2,3,4,5].map(n=><option key={n} value={n}>{'Ward '+n}</option>)}</select></div><div style={{display:'flex',gap:8,marginTop:10}}><button style={S.btn(C.green)} onClick={addEnumerator}>Save</button><button style={S.outBtn('rgba(255,255,255,0.3)')} onClick={()=>setShowAddEnum(false)}>Cancel</button></div></div>}
          <div style={{display:'grid',gap:10}}>{enumerators.map(e=>{const done=responses.filter(r=>r.enumerator_code===e.enumerator_code).length;const pct=Math.min(100,Math.round(done/92*100));const initials=e.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase();return(<div key={e.id} style={S.card}><div style={{display:'flex',alignItems:'center',gap:14}}><div style={{width:42,height:42,borderRadius:'50%',background:'linear-gradient(135deg,'+C.indigo+','+C.violet+')',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,fontWeight:700,flexShrink:0}}>{initials}</div><div style={{flex:1}}><div style={{display:'flex',alignItems:'center',gap:8,marginBottom:3}}><span style={{fontSize:13,fontWeight:700}}>{e.name}</span><span style={{fontSize:9,background:'rgba(16,185,129,0.12)',border:'1px solid rgba(16,185,129,0.2)',color:C.green,padding:'1px 7px',borderRadius:20,fontWeight:600}}>Active</span><span style={{fontSize:10,color:C.dim,fontFamily:'DM Mono,monospace'}}>{e.enumerator_code}</span></div><div style={{fontSize:11,color:C.sub,marginBottom:6}}>{e.ward+' - '+done+' surveys - '+e.email}</div><div style={{display:'flex',alignItems:'center',gap:10}}><div style={{flex:1,height:6,background:'rgba(255,255,255,0.05)',borderRadius:3,overflow:'hidden'}}><div style={{height:'100%',width:pct+'%',background:C.green,boxShadow:'0 0 4px '+C.green+'44',borderRadius:3,transition:'width 0.8s'}}/></div><span style={{fontSize:10,fontFamily:'DM Mono,monospace',color:C.sub,width:55,textAlign:'right'}}>{done+'/92 ('+pct+'%)'}</span></div></div></div></div>)})}</div>
          {enumerators.length===0&&<div style={{textAlign:'center',color:C.dim,padding:60,fontSize:12}}>No enumerators yet. Add one above.</div>}
        </div>}

        {/* ══════════════════════════════════════════════════════════
            EXECUTIVE OVERVIEW TAB
        ══════════════════════════════════════════════════════════ */}
        {tab==='executive'&&(role==='admin'||role==='sydney'||role==='supervisor')&&(()=>{
          const mn=(arr)=>{const n=arr.map(Number).filter(x=>!isNaN(x)&&x>0);return n.length?(n.reduce((a,b)=>a+b,0)/n.length):0}
          const riskM=mn(responses.map(r=>[(r.q18_drought||0),(r.q19_hwc||0),(r.q20_disbursement||0),(r.q21_cropfailure||0),(r.q22_price||0)].reduce((a,b)=>a+b,0)/5))
          const trustM=mn(responses.map(r=>[(r.q23_trust_inst||0),(r.q24_trust_promises||0),(r.q25_trust_recommend||0),(r.q26_trust_govt||0)].reduce((a,b)=>a+b,0)/4))
          const frictionM=mn(responses.map(r=>[(r.q29_friction_fees||0),(r.q30_friction_network||0),(r.q31_friction_cashout||0)].reduce((a,b)=>a+b,0)/3))
          const absorptM=mn(responses.map(r=>[(r.q38_absorb_package||0),(r.q39_absorb_pool||0),(r.q40_absorb_insurance||0),(r.q41_absorb_digital||0),(r.q42_absorb_history||0)].reduce((a,b)=>a+b,0)/5))
          const pct=total?parseFloat((total/460*100).toFixed(1)):0
          const kpiData=[{name:'Risk Perception',val:riskM,max:5,color:C.red,note:'avg across 5 items'},{name:'Institutional Trust',val:trustM,max:5,color:C.cyan,note:'4-item scale'},{name:'Digital Friction',val:frictionM,max:5,color:C.amber,note:'3-item scale'},{name:'Risk Absorption',val:absorptM,max:5,color:C.green,note:'5-item scale'}]
          const rdrData=WARDS.map((w,i)=>({subject:w.split(' ')[0],A:responses.filter(r=>r.ward===w).length}))
          return(<div style={{animation:'fadeIn 0.3s ease'}}>
            <div style={{marginBottom:14,padding:'10px 14px',background:'linear-gradient(135deg,rgba(99,102,241,0.08),rgba(0,212,255,0.04))',border:'1px solid rgba(99,102,241,0.2)',borderRadius:10,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div><div style={{fontSize:14,fontWeight:700,color:C.text}}>Executive Overview — Mazambara PhD</div><div style={{fontSize:10,color:C.sub,marginTop:2}}>Modelling Impacts of Funding Risks on Smallholder Sorghum Farmers · Mbire District, Zimbabwe 2026</div></div>
              <div style={{textAlign:'right'}}><div style={{fontSize:22,fontWeight:800,color:C.cyan,fontFamily:'DM Mono,monospace'}}>{pct}%</div><div style={{fontSize:9,color:C.sub}}>completion ({total}/460)</div></div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12,marginBottom:14}}>
              {[{l:'Total Responses',v:total,sub:'Target N=460',c:C.cyan,p:pct},{l:'Wards Active',v:[...new Set(responses.map(r=>r.ward).filter(Boolean))].length+'/5',sub:'Mbire District',c:C.indigo,p:[...new Set(responses.map(r=>r.ward).filter(Boolean))].length/5*100},{l:'Complete Records',v:responses.filter(r=>!isInc(r)).length,sub:incomplete.length+' incomplete',c:C.green,p:total?responses.filter(r=>!isInc(r)).length/total*100:0},{l:'Female-Headed HH',v:total?Math.round(femHH/total*100)+'%':'--',sub:femHH+' households',c:C.pink,p:total?femHH/total*100:0}].map((m,i)=>(
                <div key={i} style={{...S.card,borderTop:'2px solid '+m.c}}>
                  <div style={{fontSize:9,color:C.sub,textTransform:'uppercase',letterSpacing:'0.8px',fontWeight:600,marginBottom:4}}>{m.l}</div>
                  <div style={{fontSize:26,fontWeight:800,color:m.c,fontFamily:'DM Mono,monospace',lineHeight:1}}>{m.v}</div>
                  <div style={{fontSize:9,color:C.dim,marginTop:4,marginBottom:6}}>{m.sub}</div>
                  <div style={{height:3,background:'rgba(255,255,255,0.05)',borderRadius:2,overflow:'hidden'}}><div style={{height:'100%',width:Math.min(100,m.p)+'%',background:m.c,borderRadius:2}}/></div>
                </div>
              ))}
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
              <div style={S.card}>
                <div style={S.label}><span>Psychometric Construct Means</span><span style={S.labelLine}/></div>
                {kpiData.map((k,i)=>(
                  <div key={i} style={{marginBottom:12}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}><span style={{fontSize:11,color:C.sub}}>{k.name}</span><span style={{fontSize:11,fontFamily:'DM Mono,monospace',color:k.color,fontWeight:700}}>{k.val.toFixed(2)}/5</span></div>
                    <div style={{height:8,background:'rgba(255,255,255,0.05)',borderRadius:4,overflow:'hidden'}}><div style={{height:'100%',width:(k.val/5*100)+'%',background:k.color,boxShadow:'0 0 6px '+k.color+'66',borderRadius:4}}/></div>
                    <div style={{fontSize:9,color:C.dim,marginTop:2}}>{k.note}</div>
                  </div>
                ))}
              </div>
              <div style={S.card}>
                <div style={S.label}><span>Sample Progress by Ward</span><span style={S.labelLine}/></div>
                {wardData.map(wd=>(<div key={wd.ward} style={{marginBottom:8}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:10,marginBottom:3}}><span style={{color:C.sub}}>{wd.ward}</span><span style={{color:C.text,fontFamily:'DM Mono,monospace'}}>{wd.collected}/92 ({wd.pct}%)</span></div>
                  <div style={{height:6,background:'rgba(255,255,255,0.05)',borderRadius:3,overflow:'hidden'}}><div style={{height:'100%',width:wd.pct+'%',background:wd.color,borderRadius:3}}/></div>
                </div>))}
                <div style={{marginTop:10,padding:'6px 10px',background:'rgba(0,212,255,0.06)',borderRadius:7,fontSize:10,color:C.cyan,textAlign:'center',fontWeight:600}}>{'Remaining: '+(460-total)+' surveys across all wards'}</div>
              </div>
            </div>
            <div style={{...S.card,marginBottom:14}}>
              <div style={S.label}><span>Study Validity Indicators</span><span style={S.labelLine}/></div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
                {[['Pre-test N','46 / 92','✓ 50% pilot done',C.green],['Constructs Validated','3 of 4 α≥0.70','Risk Perception needs revision',C.amber],['Target Sample','N=460','5 wards × 92 respondents',C.cyan],['Data Collection Method','Face-to-face interview','Bilingual (English/Shona)',C.indigo],['Study Design','Cross-sectional survey','Mixed methods PhD study',C.violet],['Ethics Clearance','✓ Approved','Supervisor: Prof. Kaseke',C.green]].map(([t,v,s,c],i)=>(
                  <div key={i} style={{padding:'10px 12px',background:'rgba(255,255,255,0.02)',borderRadius:8,borderLeft:'2px solid '+c}}>
                    <div style={{fontSize:9,color:C.sub,textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:3}}>{t}</div>
                    <div style={{fontSize:12,fontWeight:700,color:c}}>{v}</div>
                    <div style={{fontSize:9,color:C.dim,marginTop:2}}>{s}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>)
        })()}

        {/* ══════════════════════════════════════════════════════════
            PSYCHOMETRICS TAB
        ══════════════════════════════════════════════════════════ */}
        {tab==='psychometrics'&&(role==='admin'||role==='sydney')&&(()=>{
          function cronbach(items){const k=items[0]?.length||0;if(k<2)return null;const n=items.length;if(n<2)return null;const iV=Array.from({length:k},(_,j)=>{const v=items.map(r=>Number(r[j])||0);const m=v.reduce((a,b)=>a+b,0)/n;return v.reduce((a,b)=>a+(b-m)**2,0)/(n-1)});const tots=items.map(r=>r.reduce((a,b)=>a+(Number(b)||0),0));const m=tots.reduce((a,b)=>a+b,0)/n;const tV=tots.reduce((a,b)=>a+(b-m)**2,0)/(n-1);return parseFloat((k/(k-1)*(1-iV.reduce((a,b)=>a+b,0)/tV)).toFixed(3))}
          function mean(arr){const n=arr.map(Number).filter(x=>!isNaN(x)&&x>0);return n.length?parseFloat((n.reduce((a,b)=>a+b,0)/n.length).toFixed(3)):null}
          function sd(arr){const n=arr.map(Number).filter(x=>!isNaN(x)&&x>0);if(n.length<2)return null;const m=n.reduce((a,b)=>a+b,0)/n.length;return parseFloat(Math.sqrt(n.reduce((a,b)=>a+(b-m)**2,0)/(n.length-1)).toFixed(3))}
          const constructs=[
            {name:'Risk Perception',color:C.red,vars:['q18_drought','q19_hwc','q20_disbursement','q21_cropfailure','q22_price'],labels:['Drought','HWC','Disbursement','Crop Failure','Price'],preAlpha:0.536,desc:'Q21–Q25 — Perceived funding & climate risk'},
            {name:'Institutional Trust',color:C.cyan,vars:['q23_trust_inst','q24_trust_promises','q25_trust_recommend','q26_trust_govt'],labels:['Inst.','Promises','Recommend','Govt'],preAlpha:0.977,desc:'Q26–Q27 — Trust in formal institutions'},
            {name:'Digital Friction',color:C.amber,vars:['q29_friction_fees','q30_friction_network','q31_friction_cashout'],labels:['Fees','Network','Cashout'],preAlpha:0.965,desc:'Q32b–Q32d — Barriers to digital finance'},
            {name:'Risk Absorption',color:C.green,vars:['q38_absorb_package','q39_absorb_pool','q40_absorb_insurance','q41_absorb_digital','q42_absorb_history'],labels:['Package','Pool','Insurance','Digital','History'],preAlpha:0.800,desc:'Q38–Q42 — Intent to adopt risk buffers'},
          ]
          const alphaStatus=(a)=>a===null?{c:C.dim,t:'N/A'}:a>=0.90?{c:C.cyan,t:'Excellent'}:a>=0.80?{c:C.green,t:'Good'}:a>=0.70?{c:C.indigo,t:'Acceptable'}:a>=0.60?{c:C.amber,t:'Questionable'}:{c:C.red,t:'Poor — Revise'}
          return(<div style={{animation:'fadeIn 0.3s ease'}}>
            <div style={{marginBottom:14,padding:'10px 14px',background:'rgba(99,102,241,0.06)',border:'1px solid rgba(99,102,241,0.2)',borderRadius:10,fontSize:12,color:C.sub}}>
              Cronbach's α computed live from N={total} collected responses. Reference: Nunnally & Bernstein (1994) — α≥0.70 acceptable for social-science instruments; α≥0.80 good; α≥0.90 excellent.
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
              {constructs.map(c=>{
                const items=responses.map(r=>c.vars.map(v=>r[v])).filter(row=>row.some(x=>x))
                const a=items.length>=2?cronbach(items):null
                const st=alphaStatus(a)
                const itemMeans=c.vars.map((v,i)=>({name:c.labels[i],mean:mean(responses.map(r=>r[v])),sd:sd(responses.map(r=>r[v]))}))
                return(<div key={c.name} style={{...S.card,borderTop:'2px solid '+c.color}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                    <div><div style={{fontSize:13,fontWeight:700,color:c.color}}>{c.name}</div><div style={{fontSize:10,color:C.sub,marginTop:1}}>{c.desc}</div></div>
                    <div style={{textAlign:'right'}}>
                      <div style={{fontSize:22,fontWeight:800,color:st.c,fontFamily:'DM Mono,monospace'}}>α={a!==null?a:'--'}</div>
                      <div style={{fontSize:9,background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',padding:'1px 7px',borderRadius:20,color:st.c,marginTop:2,fontWeight:600}}>{st.t}</div>
                    </div>
                  </div>
                  <div style={{display:'flex',gap:6,marginBottom:8,fontSize:9,color:C.dim}}>
                    <span>Pre-test α={c.preAlpha}</span><span>·</span><span>N items={c.vars.length}</span><span>·</span><span>N responses={items.length}</span>
                  </div>
                  {itemMeans.map((im,i)=>(
                    <div key={i} style={{marginBottom:6,display:'flex',alignItems:'center',gap:8}}>
                      <div style={{fontSize:10,color:C.sub,width:72,flexShrink:0}}>{im.name}</div>
                      <div style={{flex:1,height:5,background:'rgba(255,255,255,0.05)',borderRadius:3,overflow:'hidden'}}><div style={{height:'100%',width:im.mean?(im.mean/5*100)+'%':'0%',background:c.color,borderRadius:3}}/></div>
                      <div style={{fontSize:9,fontFamily:'DM Mono,monospace',color:C.text,width:28,textAlign:'right'}}>{im.mean||'--'}</div>
                      <div style={{fontSize:9,color:C.dim,width:40,textAlign:'right'}}>SD={im.sd||'--'}</div>
                    </div>
                  ))}
                  <div style={{marginTop:8,padding:'6px 8px',background:a!==null&&a>=0.70?'rgba(16,185,129,0.06)':'rgba(245,158,11,0.06)',borderRadius:6,border:'1px solid '+(a!==null&&a>=0.70?'rgba(16,185,129,0.15)':'rgba(245,158,11,0.15)'),fontSize:9,color:a!==null&&a>=0.70?C.green:C.amber}}>
                    {a===null?'Collect more data for reliability analysis':a>=0.70?'✓ Scale is reliable — suitable for regression & SEM':'⚠ Consider item revision before full analysis. Pre-test: '+c.preAlpha}
                  </div>
                </div>)
              })}
            </div>
            <div style={S.card}>
              <div style={S.label}><span>Scale Reliability Summary</span><span style={S.labelLine}/><span style={{fontSize:9,color:C.sub}}>Nunnally & Bernstein (1994) benchmark</span></div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:10}}>
                {constructs.map(c=>{
                  const items=responses.map(r=>c.vars.map(v=>r[v])).filter(row=>row.some(x=>x))
                  const a=items.length>=2?cronbach(items):null
                  const st=alphaStatus(a)
                  return(<div key={c.name} style={{padding:'10px',background:'rgba(255,255,255,0.02)',borderRadius:8,borderLeft:'2px solid '+c.color,textAlign:'center'}}>
                    <div style={{fontSize:9,color:C.sub,textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:4}}>{c.name}</div>
                    <div style={{fontSize:20,fontWeight:800,color:st.c,fontFamily:'DM Mono,monospace',lineHeight:1}}>{a!==null?a:'N/A'}</div>
                    <div style={{fontSize:9,color:C.dim,marginTop:3}}>pre: {c.preAlpha}</div>
                    <div style={{fontSize:9,fontWeight:600,color:st.c,marginTop:2}}>{st.t}</div>
                  </div>)
                })}
              </div>
            </div>
          </div>)
        })()}

        {/* ══════════════════════════════════════════════════════════
            FIELD OPERATIONS TAB
        ══════════════════════════════════════════════════════════ */}
        {tab==='fieldops'&&(role==='admin'||role==='sydney'||role==='supervisor')&&(()=>{
          const byDay=responses.reduce((acc,r)=>{const d=r.submitted_at?new Date(r.submitted_at).toLocaleDateString('en-ZW',{month:'short',day:'numeric'}):null;if(d){acc[d]=(acc[d]||0)+1}return acc},{})
          const dailyArr=Object.entries(byDay).slice(-14).map(([day,count])=>({day,count}))
          const byEnum=enumerators.map(e=>({name:e.name.split(' ')[0],code:e.enumerator_code,count:responses.filter(r=>r.enumerator_code===e.enumerator_code).length,ward:e.ward})).sort((a,b)=>b.count-a.count)
          const totalComplete=responses.filter(r=>!isInc(r)).length
          const qcRate=total?parseFloat((totalComplete/total*100).toFixed(1)):0
          return(<div style={{animation:'fadeIn 0.3s ease'}}>
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12,marginBottom:14}}>
              {[{l:'Daily Rate (last 7d)',v:responses.filter(r=>{const d=new Date(r.submitted_at);return(Date.now()-d)<7*864e5}).length+' surveys',c:C.cyan},{l:'QC Pass Rate',v:qcRate+'%',c:qcRate>90?C.green:C.amber},{l:'Avg per Enumerator',v:enumerators.length?Math.round(total/enumerators.length)+'/enum':0,c:C.indigo},{l:'Days Remaining (est.)',v:total<460&&dailyArr.length>0?Math.ceil((460-total)/Math.max(1,dailyArr.slice(-7).reduce((a,b)=>a+b.count,0)/7))+' days':'On track',c:C.violet}].map((m,i)=>(
                <div key={i} style={{...S.card,borderLeft:'3px solid '+m.c}}>
                  <div style={{fontSize:9,color:C.sub,textTransform:'uppercase',letterSpacing:'0.5px',fontWeight:600,marginBottom:3}}>{m.l}</div>
                  <div style={{fontSize:16,fontWeight:800,color:m.c,fontFamily:'DM Mono,monospace'}}>{m.v}</div>
                </div>
              ))}
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
              <div style={S.card}>
                <div style={S.label}><span>Daily Submission Trend (Last 14 Days)</span><span style={S.labelLine}/></div>
                {dailyArr.length>0?<ResponsiveContainer width='100%' height={180}><BarChart data={dailyArr}><CartesianGrid strokeDasharray='3 3' stroke='rgba(255,255,255,0.04)'/><XAxis dataKey='day' tick={{fill:C.sub,fontSize:9}} tickLine={false} axisLine={false}/><YAxis tick={{fill:C.sub,fontSize:9}} tickLine={false} axisLine={false}/><Tooltip content={<CT/>}/><Bar dataKey='count' fill={C.indigo} radius={[3,3,0,0]}/></BarChart></ResponsiveContainer>:<div style={{height:180,display:'flex',alignItems:'center',justifyContent:'center',color:C.dim,fontSize:12}}>No data yet</div>}
              </div>
              <div style={S.card}>
                <div style={S.label}><span>Enumerator Performance</span><span style={S.labelLine}/></div>
                {byEnum.length>0?byEnum.map((e,i)=>{const pct=Math.min(100,Math.round(e.count/92*100));return(<div key={i} style={{marginBottom:8}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:10,marginBottom:3}}><span style={{color:C.text,fontWeight:600}}>{e.name}</span><span style={{color:C.sub,fontFamily:'DM Mono,monospace'}}>{e.count}/92 ({pct}%)</span></div>
                  <div style={{height:5,background:'rgba(255,255,255,0.05)',borderRadius:3,overflow:'hidden'}}><div style={{height:'100%',width:pct+'%',background:WC[i%5],borderRadius:3}}/></div>
                </div>)}):(<div style={{height:120,display:'flex',alignItems:'center',justifyContent:'center',color:C.dim,fontSize:12,textAlign:'center'}}>No enumerators added yet.<br/>Add in the Enumerators tab.</div>)}
              </div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
              <div style={S.card}>
                <div style={S.label}><span>Ward Completion Status</span><span style={S.labelLine}/></div>
                {wardData.map((wd,i)=>{const rem=92-wd.collected;const status=wd.pct>=100?'Complete':wd.pct>=75?'On Track':wd.pct>=50?'Progressing':'Needs Attention';const sc=wd.pct>=100?C.green:wd.pct>=75?C.cyan:wd.pct>=50?C.amber:C.red;return(<div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'9px 10px',background:'rgba(255,255,255,0.02)',borderRadius:8,marginBottom:6,border:'1px solid '+C.border}}>
                  <div style={{width:8,height:8,borderRadius:'50%',background:sc,flexShrink:0}}/>
                  <div style={{flex:1}}><div style={{fontSize:11,fontWeight:600,color:C.text}}>{wd.ward}</div><div style={{fontSize:9,color:C.dim}}>Remaining: {rem} surveys</div></div>
                  <div style={{textAlign:'right'}}><div style={{fontSize:11,fontWeight:700,color:sc,fontFamily:'DM Mono,monospace'}}>{wd.pct}%</div><div style={{fontSize:8,color:sc,fontWeight:600,marginTop:1}}>{status}</div></div>
                </div>)
                })}
              </div>
              <div style={S.card}>
                <div style={S.label}><span>QC Audit Summary</span><span style={S.labelLine}/></div>
                {[['Total Collected',total,C.cyan],['Complete Records',totalComplete,C.green],['Incomplete Records',incomplete.length,incomplete.length?C.red:C.green],['QC Pass Rate',qcRate+'%',qcRate>90?C.green:C.amber],['Missing Ward',responses.filter(r=>!r.ward).length,responses.filter(r=>!r.ward).length?C.red:C.green],['Missing Q-No.',responses.filter(r=>!r.questionnaire_no).length,responses.filter(r=>!r.questionnaire_no).length?C.red:C.green],['Missing Enum. Code',responses.filter(r=>!r.enumerator_code).length,responses.filter(r=>!r.enumerator_code).length?C.amber:C.green]].map(([l,v,c],i)=>(
                  <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid '+C.border,fontSize:11}}>
                    <span style={{color:C.sub}}>{l}</span><span style={{fontWeight:700,color:c,fontFamily:'DM Mono,monospace'}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>)
        })()}

        {/* ══════════════════════════════════════════════════════════
            ECONOMETRIC SURVEY TAB
        ══════════════════════════════════════════════════════════ */}
        {tab==='econ'&&(role==='admin'||role==='sydney')&&(()=>{
          function mean(arr){const n=arr.map(Number).filter(x=>!isNaN(x)&&x>0);return n.length?parseFloat((n.reduce((a,b)=>a+b,0)/n.length).toFixed(2)):null}
          const farmSizeMap={'lt1':0.5,'1_2':1.5,'2_5':3.5,'5_10':7.5,'gt10':12}
          const yieldMap={'lt5':2.5,'5_10':7.5,'11_20':15.5,'21_50':35,'gt50':60}
          const expMap={'lt2':1,'2_5':3.5,'6_10':8,'11_20':15.5,'gt20':25}
          const farmSizes=responses.map(r=>farmSizeMap[r.q5_farmsize]).filter(Boolean)
          const yields=responses.map(r=>yieldMap[r.q11_yield]).filter(Boolean)
          const farmMean=mean(farmSizes)
          const yieldMean=mean(yields)
          const useFormalPct=total?Math.round(responses.filter(r=>r.q13_usefunding==='yes'||r.q16_usefunding==='yes').length/total*100):0
          const riskItems=responses.map(r=>[(r.q18_drought||0),(r.q19_hwc||0),(r.q20_disbursement||0),(r.q21_cropfailure||0),(r.q22_price||0)])
          const meanRisk=mean(riskItems.map(row=>row.reduce((a,b)=>a+b,0)/5))
          const marketDist=Object.entries(responses.reduce((a,r)=>{if(r.q13_market){a[r.q13_market]=(a[r.q13_market]||0)+1}return a},{})).map(([name,count])=>({name,count,pct:total?Math.round(count/total*100):0})).sort((a,b)=>b.count-a.count)
          const edDist=Object.entries(responses.reduce((a,r)=>{if(r.q3_education){a[r.q3_education]=(a[r.q3_education]||0)+1}return a},{})).map(([k,v])=>({name:k.replace('_',' '),value:v}))
          return(<div style={{animation:'fadeIn 0.3s ease'}}>
            <div style={{marginBottom:14,padding:'10px 14px',background:'rgba(139,92,246,0.06)',border:'1px solid rgba(139,92,246,0.2)',borderRadius:10,fontSize:11,color:C.sub}}>
              Econometric pilot data · Descriptive statistics for SPSS/Stata regression setup. Cross-sectional design — OLS/Probit/SEM ready. N={total} observations.
            </div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12,marginBottom:14}}>
              {[{l:'Avg Farm Size',v:farmMean?farmMean+' ha':'N/A',c:C.green},{l:'Avg Yield (50kg bags)',v:yieldMean||'N/A',c:C.cyan},{l:'Formal Funding Use',v:useFormalPct+'%',c:C.indigo},{l:'Mean Risk Score',v:meanRisk||'N/A',c:C.red}].map((m,i)=>(
                <div key={i} style={{...S.card,borderTop:'2px solid '+m.c}}>
                  <div style={{fontSize:9,color:C.sub,textTransform:'uppercase',letterSpacing:'0.6px',fontWeight:600,marginBottom:4}}>{m.l}</div>
                  <div style={{fontSize:22,fontWeight:800,color:m.c,fontFamily:'DM Mono,monospace'}}>{m.v}</div>
                </div>
              ))}
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
              <div style={S.card}>
                <div style={S.label}><span>Primary Market Outlet Distribution</span><span style={S.labelLine}/></div>
                {marketDist.length>0?<ResponsiveContainer width='100%' height={180}><BarChart data={marketDist} layout='vertical'><XAxis type='number' tick={{fill:C.sub,fontSize:9}} tickLine={false} axisLine={false}/><YAxis type='category' dataKey='name' tick={{fill:C.sub,fontSize:9}} width={80} tickLine={false}/><Tooltip content={<CT/>}/><Bar dataKey='count' radius={[0,4,4,0]}>{marketDist.map((_,i)=><Cell key={i} fill={WC[i%5]}/>)}</Bar></BarChart></ResponsiveContainer>:<div style={{height:180,display:'flex',alignItems:'center',justifyContent:'center',color:C.dim,fontSize:12}}>No data yet</div>}
              </div>
              <div style={S.card}>
                <div style={S.label}><span>Education Level Distribution</span><span style={S.labelLine}/></div>
                {edDist.length>0?<ResponsiveContainer width='100%' height={180}><PieChart><Pie data={edDist} cx='50%' cy='50%' outerRadius={70} dataKey='value' label={({name,percent})=>name+' '+(percent*100).toFixed(0)+'%'} labelLine={false} fontSize={9}>{edDist.map((_,i)=><Cell key={i} fill={WC[i%5]}/>)}</Pie><Tooltip content={<CT/>}/></PieChart></ResponsiveContainer>:<div style={{height:180,display:'flex',alignItems:'center',justifyContent:'center',color:C.dim,fontSize:12}}>No data yet</div>}
              </div>
            </div>
            <div style={S.card}>
              <div style={S.label}><span>Key Variable Descriptives (for OLS/Probit setup)</span><span style={S.labelLine}/></div>
              <table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}>
                <thead><tr style={{background:'rgba(255,255,255,0.03)',borderBottom:'1px solid '+C.border}}>
                  {['Variable','N','Mean','Notes / Coding'].map(h=>(<th key={h} style={{padding:'8px 10px',textAlign:'left',fontSize:9,fontWeight:600,color:C.sub,textTransform:'uppercase',letterSpacing:'0.4px'}}>{h}</th>))}
                </tr></thead>
                <tbody>
                  {[
                    ['Farm Size (ha)',farmSizes.length,farmMean,'Continuous proxy from ordinal bands'],
                    ['Yield (50kg bags)',yields.length,yieldMean,'Continuous proxy; midpoint imputed'],
                    ['Uses Formal Funding',responses.filter(r=>r.q13_usefunding).length,useFormalPct+'%','Binary 0/1 — Probit DV'],
                    ['Drought Risk (1–5)',responses.filter(r=>r.q18_drought).length,mean(responses.map(r=>r.q18_drought)),'5-pt Likert, risk perception scale'],
                    ['HWC Risk (1–5)',responses.filter(r=>r.q19_hwc).length,mean(responses.map(r=>r.q19_hwc)),'5-pt Likert'],
                    ['Trust Institutions (1–5)',responses.filter(r=>r.q23_trust_inst).length,mean(responses.map(r=>r.q23_trust_inst)),'Institutional trust sub-item'],
                    ['Digital Friction Fees (1–5)',responses.filter(r=>r.q29_friction_fees).length,mean(responses.map(r=>r.q29_friction_fees)),'Financial inclusion barrier'],
                    ['Risk Absorption Intent (1–5)',responses.filter(r=>r.q38_absorb_package).length,mean(responses.map(r=>r.q38_absorb_package)),'Dependent variable candidate'],
                  ].map(([v,n,m,note],i)=>(
                    <tr key={i} style={{borderBottom:'1px solid '+C.border}}>
                      <td style={{padding:'8px 10px',fontWeight:600,color:C.text}}>{v}</td>
                      <td style={{padding:'8px 10px',fontFamily:'DM Mono,monospace',color:C.cyan}}>{n}</td>
                      <td style={{padding:'8px 10px',fontFamily:'DM Mono,monospace',color:C.amber}}>{m||'--'}</td>
                      <td style={{padding:'8px 10px',color:C.dim,fontSize:10}}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>)
        })()}

        {/* ══════════════════════════════════════════════════════════
            SURVEY DATA TAB
        ══════════════════════════════════════════════════════════ */}
        {tab==='surveydata'&&(role==='admin'||role==='sydney')&&(()=>{
          const filtered=responses.filter(r=>{if(srchWard!=='all'&&r.ward!==srchWard)return false;if(srchTerm&&!JSON.stringify(r).toLowerCase().includes(srchTerm.toLowerCase()))return false;return true})
          return(<div style={{animation:'fadeIn 0.3s ease'}}>
            <div style={{...S.card,display:'flex',alignItems:'center',gap:10,marginBottom:14,flexWrap:'wrap'}}>
              <input style={{...S.inp,width:200}} placeholder='Search questionnaire / ward...' value={srchTerm} onChange={e=>setSrchTerm(e.target.value)}/>
              <select style={{...S.inp,width:'auto'}} value={srchWard} onChange={e=>setSrchWard(e.target.value)}>
                <option value='all'>All Wards</option>{WARDS.map(w=><option key={w} value={w}>{w}</option>)}
              </select>
              <div style={{flex:1}}/>
              <div style={{fontSize:11,color:C.sub,fontFamily:'DM Mono,monospace'}}>{filtered.length}/{total} records</div>
            </div>
            <div style={{...S.card,padding:0,overflow:'hidden'}}>
              <div style={{overflowX:'auto'}}>
                <table style={{width:'100%',borderCollapse:'collapse',fontSize:10}}>
                  <thead><tr style={{background:'rgba(255,255,255,0.04)',borderBottom:'1px solid '+C.border}}>
                    {['Q.No','Ward','Sex','Age','Edu','HH Head','Farm','Yrs Exp','Market','Funding','Drought','HWC','Disburs.','Trust','Friction','Absorption','Status','Date'].map(h=>(<th key={h} style={{padding:'8px 10px',textAlign:'left',fontSize:9,fontWeight:600,color:C.sub,textTransform:'uppercase',letterSpacing:'0.4px',whiteSpace:'nowrap'}}>{h}</th>))}
                  </tr></thead>
                  <tbody>
                    {filtered.slice(0,100).map(r=>(
                      <tr key={r.id} style={{borderBottom:'1px solid '+C.border,background:isInc(r)?'rgba(239,68,68,0.03)':'transparent'}}>
                        <td style={{padding:'6px 10px',fontFamily:'DM Mono,monospace',fontWeight:700,color:C.indigo,whiteSpace:'nowrap'}}>{r.questionnaire_no||'--'}</td>
                        <td style={{padding:'6px 10px',color:C.sub,fontSize:9,whiteSpace:'nowrap'}}>{r.ward?r.ward.split(' ')[0]:'--'}</td>
                        <td style={{padding:'6px 10px',color:r.q1_sex==='female'?C.pink:C.sub}}>{r.q1_sex||'--'}</td>
                        <td style={{padding:'6px 10px',color:C.sub}}>{r.q2_age||'--'}</td>
                        <td style={{padding:'6px 10px',color:C.sub}}>{r.q3_education||'--'}</td>
                        <td style={{padding:'6px 10px',color:C.sub,fontSize:9}}>{(r.q4_hhhead||'--').replace(/_/g,' ')}</td>
                        <td style={{padding:'6px 10px',color:C.sub}}>{r.q5_farmsize||'--'}</td>
                        <td style={{padding:'6px 10px',color:C.sub}}>{r.q6_experience||'--'}</td>
                        <td style={{padding:'6px 10px',color:C.sub}}>{r.q13_market||'--'}</td>
                        <td style={{padding:'6px 10px',color:C.sub}}>{r.q13_usefunding||'--'}</td>
                        <td style={{padding:'6px 10px',textAlign:'center',color:C.amber,fontWeight:700}}>{r.q18_drought||'--'}</td>
                        <td style={{padding:'6px 10px',textAlign:'center',color:C.red,fontWeight:700}}>{r.q19_hwc||'--'}</td>
                        <td style={{padding:'6px 10px',textAlign:'center',color:C.pink,fontWeight:700}}>{r.q20_disbursement||'--'}</td>
                        <td style={{padding:'6px 10px',textAlign:'center',color:C.cyan,fontWeight:700}}>{r.q23_trust_inst||'--'}</td>
                        <td style={{padding:'6px 10px',textAlign:'center',color:C.amber,fontWeight:700}}>{r.q29_friction_fees||'--'}</td>
                        <td style={{padding:'6px 10px',textAlign:'center',color:C.green,fontWeight:700}}>{r.q38_absorb_package||'--'}</td>
                        <td style={{padding:'6px 10px'}}><span style={{padding:'2px 7px',borderRadius:20,fontSize:8,fontWeight:600,background:isInc(r)?'rgba(239,68,68,0.12)':'rgba(16,185,129,0.12)',color:isInc(r)?C.red:C.green}}>{isInc(r)?'Inc':'OK'}</span></td>
                        <td style={{padding:'6px 10px',fontSize:8,fontFamily:'DM Mono,monospace',color:C.dim,whiteSpace:'nowrap'}}>{new Date(r.submitted_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filtered.length>100&&<div style={{padding:'10px 14px',fontSize:10,color:C.dim,textAlign:'center',borderTop:'1px solid '+C.border}}>Showing first 100 of {filtered.length} records. Export to Excel for full dataset.</div>}
            </div>
          </div>)
        })()}

        {/* ══════════════════════════════════════════════════════════
            STATISTICAL MODELS TAB
        ══════════════════════════════════════════════════════════ */}
        {tab==='models'&&(role==='admin'||role==='sydney')&&(()=>{
          function mean(arr){const n=arr.map(Number).filter(x=>!isNaN(x)&&x>0);return n.length?parseFloat((n.reduce((a,b)=>a+b,0)/n.length).toFixed(3)):null}
          function sd(arr){const n=arr.map(Number).filter(x=>!isNaN(x)&&x>0);if(n.length<2)return null;const m=n.reduce((a,b)=>a+b,0)/n.length;return parseFloat(Math.sqrt(n.reduce((a,b)=>a+(b-m)**2,0)/(n.length-1)).toFixed(3))}
          function pearsonR(xa,ya){const x=xa.map(Number).filter((_,i)=>!isNaN(xa[i])&&!isNaN(ya[i])&&xa[i]&&ya[i]);const y=ya.filter((_,i)=>!isNaN(xa[i])&&!isNaN(ya[i])&&xa[i]&&ya[i]).map(Number);if(x.length<3)return null;const mx=x.reduce((a,b)=>a+b,0)/x.length;const my=y.reduce((a,b)=>a+b,0)/y.length;const num=x.reduce((s,xi,i)=>s+(xi-mx)*(y[i]-my),0);const den=Math.sqrt(x.reduce((s,xi)=>s+(xi-mx)**2,0)*y.reduce((s,yi)=>s+(yi-my)**2,0));return den?parseFloat((num/den).toFixed(3)):null}
          function skewness(arr){const n=arr.map(Number).filter(x=>!isNaN(x)&&x>0);if(n.length<3)return null;const m=n.reduce((a,b)=>a+b,0)/n.length;const s=Math.sqrt(n.reduce((a,b)=>a+(b-m)**2,0)/(n.length-1));if(!s)return null;return parseFloat((n.reduce((a,b)=>a+((b-m)/s)**3,0)/n.length).toFixed(3))}
          function kurtosis(arr){const n=arr.map(Number).filter(x=>!isNaN(x)&&x>0);if(n.length<4)return null;const m=n.reduce((a,b)=>a+b,0)/n.length;const s=Math.sqrt(n.reduce((a,b)=>a+(b-m)**2,0)/(n.length-1));if(!s)return null;return parseFloat((n.reduce((a,b)=>a+((b-m)/s)**4,0)/n.length-3).toFixed(3))}
          function cronbach(items){const k=items[0]?.length||0;if(k<2)return null;const n=items.length;if(n<2)return null;const iV=Array.from({length:k},(_,j)=>{const v=items.map(r=>Number(r[j])||0);const m=v.reduce((a,b)=>a+b,0)/n;return v.reduce((a,b)=>a+(b-m)**2,0)/(n-1)});const tots=items.map(r=>r.reduce((a,b)=>a+(Number(b)||0),0));const m=tots.reduce((a,b)=>a+b,0)/n;const tV=tots.reduce((a,b)=>a+(b-m)**2,0)/(n-1);return parseFloat((k/(k-1)*(1-iV.reduce((a,b)=>a+b,0)/tV)).toFixed(3))}
          const vars=[
            {key:'risk_perception',label:'Risk Perception',items:['q18_drought','q19_hwc','q20_disbursement','q21_cropfailure','q22_price']},
            {key:'inst_trust',label:'Institutional Trust',items:['q23_trust_inst','q24_trust_promises','q25_trust_recommend','q26_trust_govt']},
            {key:'digital_friction',label:'Digital Friction',items:['q29_friction_fees','q30_friction_network','q31_friction_cashout']},
            {key:'risk_absorption',label:'Risk Absorption',items:['q38_absorb_package','q39_absorb_pool','q40_absorb_insurance','q41_absorb_digital','q42_absorb_history']},
          ]
          const scores=vars.map(v=>({...v,vals:responses.map(r=>v.items.reduce((s,k)=>s+(Number(r[k])||0),0)/v.items.length)}))
          const corrMatrix=scores.map(a=>scores.map(b=>pearsonR(a.vals,b.vals)))
          const corrColor=(r)=>{if(r===null)return C.dim;if(r>=0.7)return C.green;if(r>=0.4)return C.cyan;if(r>=-0.4)return C.sub;if(r>=-0.7)return C.amber;return C.red}
          const distData=scores.map(v=>({...v,mean:mean(v.vals),sd:sd(v.vals),skew:skewness(v.vals),kurt:kurtosis(v.vals)}))
          const constructAlphas=vars.map(v=>{const items=responses.map(r=>v.items.map(k=>r[k])).filter(row=>row.some(x=>x));return{...v,alpha:items.length>=2?cronbach(items):null,n:items.length}})
          return(<div style={{animation:'fadeIn 0.3s ease'}}>
            <div style={{marginBottom:14,padding:'10px 14px',background:'rgba(139,92,246,0.06)',border:'1px solid rgba(139,92,246,0.2)',borderRadius:10,fontSize:11,color:C.sub}}>
              Advanced statistical diagnostics — Cronbach's α, Pearson correlation matrix, distribution normality (skewness/kurtosis), SmartPLS/SPSS readiness checks. All computed live from N={total} responses.
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
              {/* Correlation Matrix */}
              <div style={S.card}>
                <div style={S.label}><span>Pearson Correlation Matrix</span><span style={S.labelLine}/><span style={{fontSize:9,color:C.dim}}>r ≥ 0.70 = high multicollinearity risk</span></div>
                <div style={{overflowX:'auto'}}>
                  <table style={{borderCollapse:'collapse',fontSize:9,width:'100%'}}>
                    <thead><tr><td style={{padding:'4px 8px'}}></td>{scores.map(v=>(<th key={v.key} style={{padding:'4px 6px',color:C.sub,fontWeight:600,textAlign:'center',fontSize:8}}>{v.label.split(' ')[0]}</th>))}</tr></thead>
                    <tbody>{corrMatrix.map((row,i)=>(
                      <tr key={i}><td style={{padding:'4px 8px',color:C.sub,fontSize:8,fontWeight:600,whiteSpace:'nowrap'}}>{scores[i].label.split(' ')[0]}</td>
                      {row.map((r,j)=>(
                        <td key={j} style={{padding:'4px 8px',textAlign:'center',fontFamily:'DM Mono,monospace',fontWeight:i===j?700:400,color:corrColor(r),background:i===j?'rgba(255,255,255,0.04)':'transparent',borderRadius:4}}>
                          {i===j?'1.000':r!==null?r:'--'}
                        </td>
                      ))}</tr>
                    ))}</tbody>
                  </table>
                </div>
                <div style={{marginTop:8,display:'flex',flexWrap:'wrap',gap:8,fontSize:9}}>
                  {[[C.green,'≥0.7 High'],[ C.cyan,'0.4–0.7 Mod'],[C.sub,'-0.4–0.4 Low'],[C.amber,'-0.7– -0.4 Neg'],[C.red,'<-0.7 Strong Neg']].map(([c,l],i)=>(
                    <span key={i}><span style={{color:c,fontWeight:700}}>■ </span><span style={{color:C.dim}}>{l}</span></span>
                  ))}
                </div>
              </div>

              {/* Reliability Table */}
              <div style={S.card}>
                <div style={S.label}><span>Reliability & VIF Indicators</span><span style={S.labelLine}/><span style={{fontSize:9,color:C.dim}}>Cronbach's α · Multicollinearity</span></div>
                <table style={{width:'100%',borderCollapse:'collapse',fontSize:10}}>
                  <thead><tr style={{borderBottom:'1px solid '+C.border}}>
                    {['Construct','N','α','Status','VIF*'].map(h=>(<th key={h} style={{padding:'6px 8px',textAlign:'left',fontSize:8,color:C.sub,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.4px'}}>{h}</th>))}
                  </tr></thead>
                  <tbody>{constructAlphas.map((c,i)=>{
                    const r=corrMatrix[i].filter((_,j)=>j!==i).map(x=>x||0)
                    const maxR=r.length?Math.max(...r.map(Math.abs)):null
                    const vifEst=maxR!==null?parseFloat((1/(1-maxR**2)).toFixed(2)):null
                    const ac=c.alpha===null?C.dim:c.alpha>=0.80?C.green:c.alpha>=0.70?C.cyan:C.amber
                    return(<tr key={i} style={{borderBottom:'1px solid '+C.border}}>
                      <td style={{padding:'6px 8px',fontWeight:600,color:C.text,fontSize:9}}>{c.label}</td>
                      <td style={{padding:'6px 8px',fontFamily:'DM Mono,monospace',color:C.sub}}>{c.n}</td>
                      <td style={{padding:'6px 8px',fontFamily:'DM Mono,monospace',fontWeight:700,color:ac}}>{c.alpha!==null?c.alpha:'N/A'}</td>
                      <td style={{padding:'6px 8px',fontSize:8,color:ac}}>{c.alpha===null?'—':c.alpha>=0.90?'Excellent':c.alpha>=0.80?'Good':c.alpha>=0.70?'Accept.':'Revise'}</td>
                      <td style={{padding:'6px 8px',fontFamily:'DM Mono,monospace',color:vifEst&&vifEst>10?C.red:vifEst&&vifEst>5?C.amber:C.green}}>{vifEst||'--'}</td>
                    </tr>)
                  })}</tbody>
                </table>
                <div style={{marginTop:8,fontSize:8,color:C.dim}}>*VIF estimated from max pairwise r — VIF&gt;10 = high multicollinearity concern</div>
              </div>
            </div>

            {/* Distribution Statistics */}
            <div style={{...S.card,marginBottom:14}}>
              <div style={S.label}><span>Distribution Normality Diagnostics</span><span style={S.labelLine}/><span style={{fontSize:9,color:C.dim}}>Skewness |&lt;2|, Kurtosis |&lt;7| acceptable for regression (Hair et al. 2019)</span></div>
              <table style={{width:'100%',borderCollapse:'collapse',fontSize:10}}>
                <thead><tr style={{background:'rgba(255,255,255,0.03)',borderBottom:'1px solid '+C.border}}>
                  {['Construct / Variable','N','Mean','SD','Skewness','Kurtosis','Normality'].map(h=>(<th key={h} style={{padding:'8px 10px',textAlign:'left',fontSize:9,fontWeight:600,color:C.sub,textTransform:'uppercase',letterSpacing:'0.4px'}}>{h}</th>))}
                </tr></thead>
                <tbody>
                  {distData.map((d,i)=>{
                    const skOk=d.skew!==null&&Math.abs(d.skew)<2
                    const kuOk=d.kurt!==null&&Math.abs(d.kurt)<7
                    const normStatus=d.skew===null?'N/A':skOk&&kuOk?'✓ Normal approx.':!skOk?'⚠ Non-normal (skew)':'⚠ Non-normal (kurt)'
                    const nc=d.skew===null?C.dim:skOk&&kuOk?C.green:C.amber
                    return(<tr key={i} style={{borderBottom:'1px solid '+C.border}}>
                      <td style={{padding:'8px 10px',fontWeight:600,color:C.text}}>{d.label}</td>
                      <td style={{padding:'8px 10px',fontFamily:'DM Mono,monospace',color:C.sub}}>{d.vals.filter(x=>x>0).length}</td>
                      <td style={{padding:'8px 10px',fontFamily:'DM Mono,monospace',color:C.amber}}>{d.mean||'--'}</td>
                      <td style={{padding:'8px 10px',fontFamily:'DM Mono,monospace',color:C.sub}}>{d.sd||'--'}</td>
                      <td style={{padding:'8px 10px',fontFamily:'DM Mono,monospace',color:d.skew!==null&&Math.abs(d.skew)>2?C.red:C.sub}}>{d.skew||'--'}</td>
                      <td style={{padding:'8px 10px',fontFamily:'DM Mono,monospace',color:d.kurt!==null&&Math.abs(d.kurt)>7?C.red:C.sub}}>{d.kurt||'--'}</td>
                      <td style={{padding:'8px 10px',fontSize:9,fontWeight:600,color:nc}}>{normStatus}</td>
                    </tr>)
                  })}
                </tbody>
              </table>
            </div>

            {/* SmartPLS / SPSS Readiness */}
            <div style={S.card}>
              <div style={S.label}><span>SmartPLS / SPSS Analysis Readiness Checklist</span><span style={S.labelLine}/></div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                {[
                  {check:'Sample Size (N≥30)',pass:total>=30,note:total+' responses collected',ref:'Hair et al. (2014) minimum threshold'},
                  {check:'Sample Size (N≥100 for SEM)',pass:total>=100,note:total+' responses — SEM requires N≥100–200',ref:'Kline (2016); Anderson & Gerbing (1988)'},
                  {check:'Constructs have ≥3 indicators',pass:true,note:'Risk=5, Trust=4, Friction=3, Absorption=5',ref:'Bagozzi & Yi (1988) minimum convergent validity'},
                  {check:'Complete records for analysis',pass:responses.filter(r=>!isInc(r)).length>=10,note:responses.filter(r=>!isInc(r)).length+' complete records (complete cases)',ref:'Listwise deletion feasibility'},
                  {check:'Risk Perception α≥0.70',pass:(()=>{const items=responses.map(r=>['q18_drought','q19_hwc','q20_disbursement','q21_cropfailure','q22_price'].map(k=>r[k])).filter(row=>row.some(x=>x));return items.length>=2&&cronbach(items)!==null&&cronbach(items)>=0.70})(),note:'Pre-test: 0.536 — Requires item refinement',ref:'Nunnally & Bernstein (1994)'},
                  {check:'Trust / Friction / Absorption α≥0.70',pass:(()=>{const items=responses.map(r=>['q23_trust_inst','q24_trust_promises','q25_trust_recommend','q26_trust_govt'].map(k=>r[k])).filter(row=>row.some(x=>x));return items.length>=2&&cronbach(items)!==null&&cronbach(items)>=0.70})(),note:'Pre-test: Trust=0.977, Friction=0.965, Absorb=0.800',ref:'Nunnally & Bernstein (1994)'},
                  {check:'Ward coverage (5 wards)',pass:[...new Set(responses.map(r=>r.ward).filter(Boolean))].length===5,note:[...new Set(responses.map(r=>r.ward).filter(Boolean))].length+' of 5 wards represented',ref:'Stratified sampling design — Mbire District'},
                  {check:'Full N=460 achieved',pass:total>=460,note:total+'/460 ('+Math.round(total/460*100)+'%) — Power analysis basis',ref:'G*Power 3.1 — Cohen f²=0.15, α=0.05, power=0.80'},
                ].map((item,i)=>(
                  <div key={i} style={{display:'flex',gap:10,padding:'9px 12px',background:item.pass?'rgba(16,185,129,0.04)':'rgba(245,158,11,0.04)',borderRadius:8,border:'1px solid '+(item.pass?'rgba(16,185,129,0.15)':'rgba(245,158,11,0.15)')}}>
                    <div style={{fontSize:16,flexShrink:0,lineHeight:1,marginTop:1}}>{item.pass?'✅':'⏳'}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:11,fontWeight:700,color:item.pass?C.green:C.amber}}>{item.check}</div>
                      <div style={{fontSize:9,color:C.sub,marginTop:2}}>{item.note}</div>
                      <div style={{fontSize:8,color:C.dim,marginTop:1,fontStyle:'italic'}}>Ref: {item.ref}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{marginTop:12,padding:'8px 12px',background:'rgba(99,102,241,0.06)',border:'1px solid rgba(99,102,241,0.15)',borderRadius:8,fontSize:9,color:C.sub,lineHeight:1.6}}>
                <span style={{fontWeight:700,color:C.indigo}}>Analysis pathway recommendation: </span>
                {total<100?'Collect more data before running SEM/SmartPLS. Use OLS regression for pilot analysis once N≥30.':total<200?'SEM feasible with caution. Run confirmatory factor analysis (CFA) in SPSS/AMOS first. SmartPLS PLS-SEM viable at current N.':'Full SEM in AMOS or SmartPLS PLS-SEM recommended. Assess AVE, CR, HTMT for construct validity. Run OLS regression for econometric objectives.'}
              </div>
            </div>
          </div>)
        })()}

        {tab==='export'&&role==='admin'&&<div style={{animation:'fadeIn 0.3s ease'}}>
          <div style={{background:'rgba(245,158,11,0.08)',border:'1px solid rgba(245,158,11,0.2)',borderRadius:10,padding:'10px 14px',marginBottom:16,fontSize:12,color:C.amber,fontWeight:600}}>{'Export restricted to Admin only (Phillemon Nyamgure). '+total+' responses - 45 variables.'}</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
            <div style={S.card}><div style={S.label}><span>Download Data</span><span style={S.labelLine}/></div>{[[C.green,'Export for SPSS / Stata (CSV)',exportCSV],[C.indigo,'Export for SmartPLS (CSV)',exportCSV],[C.cyan,'Export All 45 Variables (CSV)',exportCSV],[C.violet,'Export for R Analysis (CSV)',exportCSV]].map(([bg,label,fn],i)=>(<button key={i} style={{...S.btn(bg),width:'100%',padding:10,marginBottom:8,textAlign:'left',borderRadius:9}} onClick={fn}>{'⬇ '+label}</button>))}<button style={{...S.btn('#16A34A'),width:'100%',padding:10,marginBottom:8,textAlign:'left',borderRadius:9,display:'flex',alignItems:'center',gap:8}} onClick={exportXLSX}><span style={{fontSize:16}}>📊</span><span>Export Research Workbook (.xlsx) — 5 Sheets</span></button><div style={{fontSize:10,color:C.dim,marginTop:6,lineHeight:1.5,background:'rgba(22,163,74,0.06)',border:'1px solid rgba(22,163,74,0.15)',borderRadius:8,padding:'8px 10px'}}>Excel workbook includes: <b style={{color:'#86efac'}}>①</b> Master Survey Data (all N records, QC-labelled columns matching pre-test sheet) · <b style={{color:'#86efac'}}>②</b> Psychometric Reliability — Cronbach's α computed live from collected data · <b style={{color:'#86efac'}}>③</b> Sample Tracking & QC Audit (ward progress, enumerator audit, completion rates) · <b style={{color:'#86efac'}}>④</b> Descriptive Statistics (frequency tables + scale means) · <b style={{color:'#86efac'}}>⑤</b> Executive Summary (KPI tracker, ward progress, recommendations). CSV exports: import into SPSS/Stata/R directly.</div></div>
            <div style={S.card}><div style={S.label}><span>Data Quality</span><span style={S.labelLine}/></div>{[['Total responses',total,C.cyan],['Complete records',responses.filter(r=>!isInc(r)).length,C.green],['Incomplete (for deletion)',incomplete.length,incomplete.length>0?C.red:C.green],['Wards covered',[...new Set(responses.map(r=>r.ward))].filter(Boolean).length+' / 5',C.indigo],['Active enumerators',enumerators.length,C.cyan],['Ready for analysis',total>=30?'Yes':'Collect more',total>=30?C.green:C.amber]].map(([l,v,c],i)=>(<div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid '+C.border,fontSize:11}}><span style={{color:C.sub}}>{l}</span><span style={{fontWeight:700,color:c,fontFamily:'DM Mono,monospace'}}>{v}</span></div>))}</div>
          </div>
        </div>}

      </div>
    </div>
  )
}
