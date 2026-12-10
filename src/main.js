// ============================================================
// MAIN / INIT — Wires up overlay-dismiss handlers, input listeners, then boots the app
// ============================================================
wireOverlayDismiss('addAccOverlay', closeAddAccount);
wireOverlayDismiss('renameWalletOverlay', closeRenameWalletModal);
wireOverlayDismiss('goalOverlay', closeGoalModal);
wireOverlayDismiss('settingsOverlay', closeSettingsModal);
wireOverlayDismiss('statusOverlay', closeStatusModal);
wireOverlayDismiss('confirmOverlay', closeConfirmModal);
wireOverlayDismiss('addWalletTypeOverlay', closeAddWalletType);
wireOverlayDismiss('tokOverlay', closeTokModal);
wireOverlayDismiss('cexTokOverlay', closeCexTokModal);
wireOverlayDismiss('valueEditOverlay', closeValueEditModal);
wireOverlayDismiss('pnlDetailOverlay', closePnlDetailModal);
wireOverlayDismiss('visibilityOverlay', closeVisibilityModal);
wireOverlayDismiss('networkVisibilityOverlay', closeNetworkVisibilityModal);
document.getElementById('acc-name').addEventListener('keydown',e=>{if(e.key==='Enter')confirmAddAccount();if(e.key==='Escape')closeAddAccount();});
document.getElementById('rename-wallet-input').addEventListener('keydown',e=>{if(e.key==='Enter')confirmRenameWallet();if(e.key==='Escape')closeRenameWalletModal();});
document.getElementById('goal-input').addEventListener('keydown',e=>{if(e.key==='Enter')confirmGoalUpdate();if(e.key==='Escape')closeGoalModal();});
document.getElementById('cw-addr').addEventListener('input',checkWalletFormReady);
document.getElementById('cw-sol-addr').addEventListener('input',checkWalletFormReady);
document.getElementById('mw-name').addEventListener('input',()=>{ if(selectedWalletType==='cex') onCexNameInput(); else checkWalletFormReady(); });
document.getElementById('mw-name').addEventListener('focus',()=>{ if(selectedWalletType==='cex') showCexBrandDropdown(); });
document.getElementById('mw-name').addEventListener('keydown',e=>{ if(e.key==='Escape') hideCexBrandDropdown(); });
document.addEventListener('click',e=>{
  const dd=document.getElementById('cex-brand-dd');
  if(!dd||dd.style.display==='none') return;
  if(e.target.id==='mw-name'||dd.contains(e.target)) return;
  hideCexBrandDropdown();
});
document.getElementById('cex-token-name').addEventListener('input',()=>{ if(selectedWalletType==='cex') onCexAddTokInput(); else checkWalletFormReady(); });
document.getElementById('mw-amount').addEventListener('input',()=>{ if(selectedWalletType==='cex') updateCexAddPreview(); else checkWalletFormReady(); });
document.getElementById('cex-add-match').addEventListener('change',onCexAddMatchChange);
document.getElementById('cw-addr').addEventListener('keydown',e=>{if(e.key==='Enter')confirmAddWallet();});
document.getElementById('tok-contract').addEventListener('input',onTokInput);
document.getElementById('tok-contract').addEventListener('keydown',e=>{if(e.key==='Escape')closeTokModal();});
document.getElementById('cex-tok-name').addEventListener('input',onCexTokInput);
document.getElementById('cex-tok-amount').addEventListener('input',updateCexImportPreview);
document.getElementById('cex-tok-match').addEventListener('change',onCexTokMatchChange);
document.getElementById('cex-tok-amount').addEventListener('keydown',e=>{if(e.key==='Enter')confirmCexTokenImport();if(e.key==='Escape')closeCexTokModal();});
document.getElementById('cex-tok-name').addEventListener('keydown',e=>{if(e.key==='Enter')confirmCexTokenImport();if(e.key==='Escape')closeCexTokModal();});
document.getElementById('value-amount').addEventListener('input',checkValueEditReady);
document.getElementById('value-transfer-target').addEventListener('change',checkValueEditReady);
document.getElementById('value-amount').addEventListener('keydown',e=>{if(e.key==='Enter')applyValueEdit();if(e.key==='Escape')closeValueEditModal();});
document.getElementById('pnl-card-d').addEventListener('click',()=>openPnlDetailModal(1));
document.getElementById('pnl-card-w').addEventListener('click',()=>openPnlDetailModal(7));
document.getElementById('pnl-card-m').addEventListener('click',()=>openPnlDetailModal(31));
document.getElementById('pnl-card-y').addEventListener('click',()=>openPnlDetailModal(365));
document.getElementById('settings-import-file').addEventListener('change',importSettingsData);
function initPullToRefresh(){
  const ind=document.getElementById('ptr-indicator');
  const txt=document.getElementById('ptr-txt');
  const refreshBtn=document.getElementById('refresh-btn');
  if(!ind || !txt) return;
  let startY=null, triggered=false;
  const THRESHOLD=68;

  document.addEventListener('touchstart',e=>{
    if(DR || document.querySelector('.overlay.open') || window.scrollY>2 || refreshBtn?.disabled) { startY=null; return; }
    startY=e.touches?.[0]?.clientY ?? null;
    triggered=false;
  },{passive:true});

  document.addEventListener('touchmove',e=>{
    if(startY===null || DR || document.querySelector('.overlay.open') || window.scrollY>2) return;
    const dy=(e.touches?.[0]?.clientY ?? startY)-startY;
    if(dy>14){
      ind.classList.add('show');
      if(dy>=THRESHOLD){
        triggered=true;
        ind.classList.add('ready');
        txt.textContent='Release to refresh';
      } else {
        triggered=false;
        ind.classList.remove('ready');
        txt.textContent='Pull to refresh';
      }
    }
  },{passive:true});

  document.addEventListener('touchend',()=>{
    if(startY===null) return;
    startY=null;
    ind.classList.remove('show','ready');
    if(triggered){
      triggered=false;
      refreshAll();
    }
  },{passive:true});
}

initCurrencyDropdown();
updatePrivacyButtonUi();
initPullToRefresh();
window.addEventListener('online',()=>{ setOfflineMode(false); render(); });
window.addEventListener('offline',()=>{ setOfflineMode(true); render(); });

boot();