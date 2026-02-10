#!/usr/bin/env python3
"""
Fix profile.html by adding missing Edit Profile modal and JavaScript functions
"""

# Read the file
with open('profile.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Define the Edit Profile modal HTML to insert
edit_modal_html = '''
    <!-- EDIT PROFILE MODAL -->
    <div id="editProfileModal"
        class="hidden fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center"
        role="dialog" aria-labelledby="editProfileTitle" aria-modal="true">
        <div class="relative bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div class="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 id="editProfileTitle" class="text-2xl font-bold text-app-text">Edit Profile</h2>
                <button onclick="closeEditModal()" class="text-app-subtext hover:text-app-text" aria-label="Close modal">
                    <i data-lucide="x" class="w-6 h-6"></i>
                </button>
            </div>
            <form id="editProfileForm" class="p-6 space-y-4">
                <div>
                    <label for="editName" class="block text-sm font-medium text-app-text mb-1">Full Name</label>
                    <input type="text" id="editName" name="name" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-app-blue">
                </div>
                <div>
                    <label for="editEmail" class="block text-sm font-medium text-app-text mb-1">Email</label>
                    <input type="email" id="editEmail" name="email" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-app-blue">
                </div>
                <div>
                    <label for="editPhone" class="block text-sm font-medium text-app-text mb-1">Phone</label>
                    <input type="tel" id="editPhone" name="phone" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-app-blue">
                </div>
                <div>
                    <label for="editLocation" class="block text-sm font-medium text-app-text mb-1">Location</label>
                    <input type="text" id="editLocation" name="location" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-app-blue">
                </div>
                <div class="flex justify-end space-x-3 pt-4">
                    <button type="button" onclick="closeEditModal()"
                        class="px-4 py-2 text-app-subtext hover:text-app-text border border-gray-300 rounded-lg hover:bg-gray-50">
                        Cancel
                    </button>
                    <button type="submit" class="px-4 py-2 bg-app-blue text-white rounded-lg hover:bg-blue-600">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    </div>
    <!-- END EDIT PROFILE MODAL -->
'''

# Define JavaScript functions to insert
js_functions = '''
        // --- Profile Edit Functions ---
        function openEditModal() {
            const data = getProfileData();
            document.getElementById('editName').value = data.name;
            document.getElementById('editEmail').value = data.email;
            document.getElementById('editPhone').value = data.phone;
            document.getElementById('editLocation').value = data.location;
            editProfileModal.classList.remove('hidden');
            editProfileModal.classList.add('flex');
            appFrame.setAttribute('aria-hidden', 'true');
        }

        function closeEditModal() {
            editProfileModal.classList.remove('flex');
            editProfileModal.classList.add('hidden');
            appFrame.setAttribute('aria-hidden', 'false');
        }

        function saveProfileChanges(event) {
            event.preventDefault();
            const name = document.getElementById('editName').value.trim();
            const email = document.getElementById('editEmail').value.trim();
            const phone = document.getElementById('editPhone').value.trim();
            const location = document.getElementById('editLocation').value.trim();
            
            if (!name || !email || !phone || !location) {
                alert('All fields are required');
                return;
            }
            
            const newProfileData = { name, email, phone, location };
            setProfileData(newProfileData);
            loadProfileData();
            closeEditModal();
            
            try {
                const channel = new BroadcastChannel('profileChannel');
                channel.postMessage({ type: 'profileUpdate', profile: newProfileData });
                channel.close();
            } catch (e) {}
            
            alert('Profile updated successfully!');
        }

        if (editProfileForm) {
            editProfileForm.addEventListener('submit', saveProfileChanges);
        }

        function openLogoutModal(event) {
            event.preventDefault();
            logoutModal.classList.remove('hidden');
            logoutModal.classList.add('flex');
            appFrame.setAttribute('aria-hidden', 'true');
        }

        function closeLogoutModal() {
            logoutModal.classList.remove('flex');
            logoutModal.classList.add('hidden');
            appFrame.setAttribute('aria-hidden', 'false');
        }

        function confirmLogout() {
            localStorage.clear();
            window.location.href = 'signin.html';
        }

'''

# Step 1: Remove existing broken edit modal if present
if '<!-- EDIT PROFILE MODAL -->' in content:
    start = content.find('<!-- EDIT PROFILE MODAL -->')
    end = content.find('<!-- END EDIT PROFILE MODAL -->') + len('<!-- END EDIT PROFILE MODAL -->')
    content = content[:start] + content[end:]
    print("Removed existing broken Edit Profile modal")

# Step 2: Insert Edit Profile modal after logout modal
logout_end = '<!-- END LOGOUT CONFIRMATION MODAL -->'
if logout_end in content:
    insert_pos = content.find(logout_end) + len(logout_end)
    content = content[:insert_pos] + edit_modal_html + content[insert_pos:]
    print("Inserted Edit Profile modal HTML")
else:
    print("ERROR: Could not find logout modal end marker")

# Step 3: Fix DOMContentLoaded with lucide.createIcons()
old_dom_line = "document.addEventListener('DOMContentLoaded', function() { lucide.createIcons(); }); lucide.createIcons();"
new_dom_content = """document.addEventListener('DOMContentLoaded', function() {
            lucide.createIcons();
            if (typeof loadProfileData === 'function') loadProfileData();
            if (typeof renderDisabilityBadges === 'function') renderDisabilityBadges();
        });
        lucide.createIcons();"""

if old_dom_line in content:
    content = content.replace(old_dom_line, new_dom_content)
    print("Fixed DOMContentLoaded listener")

# Step 4: Add JavaScript functions before closing script tag
# Find the last </script> tag
last_script_pos = content.rfind('</script>')
if last_script_pos > 0:
    # Check if functions already exist
    if 'function openEditModal()' not in content:
        content = content[:last_script_pos] + js_functions + '\n    ' + content[last_script_pos:]
        print("Inserted JavaScript functions")
    else:
        print("JavaScript functions already exist")
else:
    print("ERROR: Could not find closing script tag")

# Write the fixed content
with open('profile.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("\n✅ Profile.html has been fixed!")
print("Changes made:")
print("  - Edit Profile modal HTML added/fixed")
print("  - JavaScript functions added (openEditModal, closeEditModal, saveProfileChanges, logout)")
print("  - DOMContentLoaded with lucide.createIcons() fixed")
