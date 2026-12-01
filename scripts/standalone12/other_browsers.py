"""Secondary native browser on the runner. Never enable Remote Automation or
change a security policy. A blocked driver or WebGL denial is NOT a pass."""
import json
import platform
import sys
from pathlib import Path
from selenium import webdriver
from selenium.webdriver.support.ui import WebDriverWait

kind, input_file, output = sys.argv[1:]
r = {'browser': kind, 'system': platform.system(), 'tested': False, 'ready': False}
driver = None
try:
    driver = webdriver.Safari() if kind == 'Safari' else webdriver.Firefox()
    r['tested'] = True
    r['version'] = driver.capabilities.get('browserVersion')
    driver.get(Path(input_file).resolve().as_uri())
    js = driver.execute_script
    wait = WebDriverWait(driver, 150, poll_frequency=.2)
    wait.until(lambda _: js("return !document.querySelector('#disk-continue').hidden || document.querySelector('#disk').hidden || !!document.querySelector('#disk[role=alert]')"))
    if js("return !document.querySelector('#disk-continue').hidden"):
        driver.find_element('id','disk-continue').click()
    wait.until(lambda _: js("return document.querySelector('#disk').hidden || !!document.querySelector('#disk[role=alert]')"))
    r['notice'] = js("return document.querySelector('#disk').hidden ? null : document.querySelector('#disk-text').textContent")
    if not r['notice']:
        r['badge'] = js("return document.querySelector('#build-id').textContent")
        r['assets'] = js('return __PACK_DISK_ASSETS__.size')
        js("document.querySelector('#btn-play').click();document.querySelector('#btn-start-race').click()")
        wait.until(lambda _: js("return __PACK_ATTACK__.manager.phase==='RACING'"))
        r.update(js('const {engine:e,manager:m}=__PACK_ATTACK__;return {phase:m.phase,field:m.racers.length,profile:e.pilot.choice,target:e.pilot.target,glError:e.renderer.getContext().getError(),network:performance.getEntriesByType("resource").filter(v=>/^https?:/.test(v.name)).length}'))
        assert r['field']==12 and r['assets']==129 and r['glError']==r['network']==0 and r['profile']=='AUTO' and r['target']==60
        r['ready']=True
except Exception as exc:
    # No paths, environment or service URLs in the receipt.
    r['errorType']=type(exc).__name__
    r['message']=str(exc).split('Stacktrace:')[0].splitlines()[0][:350]
finally:
    if driver:
        driver.quit()
    dest=Path(output); dest.mkdir(parents=True,exist_ok=True)
    (dest/'secondary.json').write_text(json.dumps(r,indent=2)+'\n')
    print('::notice title=Secondary browser::'+json.dumps(r))
