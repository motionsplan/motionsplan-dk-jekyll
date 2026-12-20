# _plugins/pinterest_pins.rb
Jekyll::Hooks.register :site, :post_read do |site|
  gen_dir = File.join(site.source, "assets/images/pinterest/generated")
  pins = {}

  if File.directory?(gen_dir)
    Dir.glob(File.join(gen_dir, "*.jpg")).each do |file|
      pins["/assets/images/pinterest/generated/#{File.basename(file)}"] = true
    end
  end

  site.data["pinterest_pins"] = pins.empty? ? nil : pins
end