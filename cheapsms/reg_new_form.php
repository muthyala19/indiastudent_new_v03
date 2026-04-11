<!-- RIGHT FORM --> 
        <div class="right-form">
            <div class="step-bar">
                <div class="step done"><div class="step-dot">✓</div><div class="step-label">Your Details</div></div>
                <div class="step-line done"></div>
                <div class="step active"><div class="step-dot">2</div><div class="step-label">Services</div></div>
                <div class="step-line"></div>
                <div class="step"><div class="step-dot">3</div><div class="step-label">Submit</div></div>
                <div class="step-line"></div>
                <div class="step"><div class="step-dot">4</div><div class="step-label">Demo Live!</div></div>
            </div>

            <div class="demo-card">
                <!-- Personal Info -->
                <div class="fst"><div class="fst-ico ico-o">👤</div><div class="fst-txt"><h3>Personal Information</h3><p>We'll use this to create your demo account and send login credentials</p></div></div>
                <div class="fg2">
                    <div class="fw"><label>Full Name <span class="req">*</span></label><input type="text" id="fname" 
                    full_name" placeholder="e.g. Rajesh Kumar"></div>
                    <div class="fw"><label>Email Address <span class="req">*</span></label><input type="email" id="email" name="email" placeholder="rajesh@yourcompany.com"></div>
                    <div class="fw">
                        <label>
                             <span class="req">*</span></label>
                        <input type="password" id="pw" name="password" placeholder="Min. 8 characters" minlength="8" required>
                    </div>
                    <div class="fw">
                        <label>Confirm Password <span class="req">*</span></label>
                        <input type="password" id="cpw" name="confirm_password" placeholder="Repeat password" required>
                    </div>
                    <div class="fw" style="grid-column:1/-1;">
                        <label>WhatsApp / Mobile <span class="req">*</span></label>
                        <div class="phone-row">
                            <select id="ccode" name="country_code">
                                <option value="+91">🇮🇳 +91</option><option value="+1">🇺🇸 +1</option>
                                <option value="+44">🇬🇧 +44</option><option value="+971">🇦🇪 +971</option>
                                <option value="+65">🇸🇬 +65</option><option value="+61">🇦🇺 +61</option>
                                <option value="+60">🇲🇾 +60</option><option value="+966">🇸🇦 +966</option>
                                <option value="+974">🇶🇦 +974</option><option value="+965">🇰🇼 +965</option>
                                <option value="+973">🇧🇭 +973</option><option value="+968">🇴🇲 +968</option>
                                <option value="+49">🇩🇪 +49</option><option value="+33">🇫🇷 +33</option>
                                <option value="+86">🇨🇳 +86</option><option value="+81">🇯🇵 +81</option>
                                <option value="+92">🇵🇰 +92</option><option value="+880">🇧🇩 +880</option>
                                <option value="+94">🇱🇰 +94</option><option value="+977">🇳🇵 +977</option>
                                <option value="+55">🇧🇷 +55</option><option value="+27">🇿🇦 +27</option>
                                <option value="+234">🇳🇬 +234</option><option value="+254">🇰🇪 +254</option>
                                <option value="+66">🇹🇭 +66</option><option value="+62">🇮🇩 +62</option>
                            </select>
                            <input type="tel" id="mobile" name="mobile" placeholder="98765 43210">
                        </div>
                    </div>
                    <div class="fw"><label>Country <span class="req">*</span></label><input type="text" id="country" placeholder="Enter your country" autocomplete="country-name"></div>
                    <div class="fw"><label>Company / Business Name</label><input type="text" id="company" name="company_name" placeholder="Your Company Pvt. Ltd."></div>
                    <div class="fw"><label>Company Located At</label><input type="text" id="company_location" name="company_location" placeholder="City, State, Country"></div>
                </div>

                <!-- Services -->
                <div class="fst"><div class="fst-ico ico-g">🚀</div><div class="fst-txt"><h3>Services Required</h3><p>Select your primary service — we'll demo this first</p></div></div>
                <div class="fg2">
                    <div class="fw col-full">
                        <label>Primary Service for Demo <span class="req">*</span></label>
                        <select id="primary_svc" name="primary_service">
                            <option value="">— Choose Primary Service —</option>
                            <optgroup label="📱 Bulk SMS">
                                <option>Promo / Marketing</option>
                                <option>Tran / OTP / Utility</option>
                                <option>Gaming / Casino</option>
                                <option>Two Way SMS</option>
                            </optgroup>
                            <optgroup label="💬 WhatsApp">
                                <option>Bulk WhatsApp</option>
                                <option>WhatsApp Business API (META)</option>
                            </optgroup>
                            <option>🌐 RCS Messaging</option>
                            <option>🎙️ Voice Broadcasting</option>
                            <option>🎙️ Voice QOS</option>
                            <option>📞 SIP Trunks / TDM</option>
                            <option>📱 DID Numbers</option>
                            <option>📟 Toll-Free Numbers</option>
                            <option>☁️ Cloud PBX</option>
                            <option>💼 MS Teams Routing</option>
                            <option>🏷️ White-Label Reseller</option>
                            <option>🔌 Custom API / Integration</option>
                            <optgroup label="🤖 AI Automation">
                                <option>⚙️ AI Agents</option>
                                <option>🤖 AI Chatbots</option>
                                <option>🚀 AI Tools</option>
                            </optgroup>
                        </select>
                    </div>
                </div>

                <!-- Also Interested In -->
                <div style="margin-top:18px;">
                    <div class="fw"><label>Also Interested In</label></div>
                    <div class="cbgrid" style="margin-top:12px;" id="cbGrid">
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>📢 Promo / Marketing SMS</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🔐 Tran / OTP / Utility SMS</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🎮 Gaming / Casino SMS</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🎰 Two Way SMS</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>💬 Bulk WhatsApp</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🏢 WhatsApp Business API(META)</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🌐 RCS Messaging</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🎙️ Voice Broadcasting</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🎙️Voice QOS</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>📞 SIP Trunks /TDM</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>📱 DID Numbers</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>📟 Toll-Free Numbers</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>☁️ Cloud PBX</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>💼 MS Teams Routing</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🏷️ White-Label Reseller</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🔌 Custom API / Integration</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>⚙️AI Agents</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🤖 AI Chatbots</div>
                        <div class="ci" onclick="tick(this)"><div class="cbox"></div>🚀️AI Tools</div>
                    </div>
                </div>

                <div class="fdiv"></div>

                <!-- Volume -->
                <div class="fst"><div class="fst-ico ico-p">📊</div><div class="fst-txt"><h3>Volume</h3><p>Helps us configure the right routes and pricing for your demo</p></div></div>
                <div class="fg2">
                    <div class="fw col-full">
                        <label>Estimated SMS / WhatsApp / Voice Volume</label>
                        <div class="vchips" id="vc1">
                            <div class="vchip" onclick="chip(this,'vc1')">Under 10K</div>
                            <div class="vchip" onclick="chip(this,'vc1')">10K – 100K</div>
                            <div class="vchip" onclick="chip(this,'vc1')">0.1M – 1M</div>
                            <div class="vchip" onclick="chip(this,'vc1')">1M – 10M</div>
                            <div class="vchip" onclick="chip(this,'vc1')">10M+</div>
                        </div>
                    </div>
                </div>
                <div class="fg2" style="margin-top:18px;">
                    <div class="fw">
                        <label>Sending Country <span class="req">*</span></label>
                        <select id="sendingCountry" name="sending_country">
                            <option value="">— Select Sending Country —</option>
                            <option>India</option><option>United States</option><option>United Kingdom</option><option>United Arab Emirates</option><option>Saudi Arabia</option><option>Qatar</option><option>Kuwait</option><option>Bahrain</option><option>Oman</option><option>Singapore</option><option>Malaysia</option><option>Australia</option><option>Germany</option><option>France</option><option>Canada</option><option>Indonesia</option><option>Thailand</option><option>Bangladesh</option><option>Sri Lanka</option><option>Nepal</option><option>Pakistan</option><option>Nigeria</option><option>Kenya</option><option>South Africa</option><option>Other</option>
                        </select>
                    </div>
                    <div class="fw">
                        <label>Receiving Country <span class="req">*</span></label>
                        <select id="receivingCountry" name="receiving_country">
                            <option value="">— Select Receiving Country —</option>
                            <option>India</option><option>United States</option><option>United Kingdom</option><option>United Arab Emirates</option><option>Saudi Arabia</option><option>Qatar</option><option>Kuwait</option><option>Bahrain</option><option>Oman</option><option>Singapore</option><option>Malaysia</option><option>Australia</option><option>Germany</option><option>France</option><option>Canada</option><option>Indonesia</option><option>Thailand</option><option>Bangladesh</option><option>Sri Lanka</option><option>Nepal</option><option>Pakistan</option><option>Nigeria</option><option>Kenya</option><option>South Africa</option><option>Other</option>
                        </select>
                    </div>
                </div>

                <!-- T&C Checkbox -->
                <div id="confirmBox">
                    <p>By submitting your details, you agree to our Terms of Service & Privacy Policy.</p>
                    <p>Do you confirm and agree to proceed?</p>
                    <div>
                        <button onclick="handleAnswer('yes')" id="btnYes" style="border-color: var(--green); color: var(--green);" onmouseover="this.style.background='var(--green)';this.style.color='#000';" onmouseout="this.style.background='transparent';this.style.color='var(--green)';">
                            ✅ Yes I Agree
                        </button>
                        <button onclick="handleAnswer('no')" id="btnNo" style="border-color: #ff4d4d; color: #ff4d4d;" onmouseover="this.style.background='#ff4d4d';this.style.color='#fff';" onmouseout="this.style.background='transparent';this.style.color='#ff4d4d';">
                            ❌ No Cancel
                        </button>
                    </div>
                    <p style="margin-top:12px; font-size:12px; color:rgba(255,255,255,0.5);">To get instant demo pay $5 to activate your demo account. This $5 will be fully credited to your Main account Balance.</p>
                </div>

            </div><!-- /demo-card -->
        </div><!-- /right-form -->