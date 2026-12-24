var assert = chai.assert;


describe('Test Leaflet Extras', function() {

    describe('L.Control.ResetView', function() {

        var map,
            control,
            button;

        before(function() {
            map = L.map('map').fitWorld();

            control = new L.Control.ResetView(L.latLngBounds([[1, 1], [3, 3]]));
            control.addTo(map);

            button = control._container.getElementsByTagName('a')[0];
        });

        after(function() {
            map.removeControl(control);
            map.remove();
        });

        it("should reset view on button click", function(done) {
            var callback = sinon.spy();
            map.on('viewreset', callback);
            happen.click(button);
            assert.isTrue(callback.called);
            done();
        });

        it("should wrap plain reset view icon paths in url()", function() {
            var script = document.createElement('script');
            script.id = 'Control-ResetView-ICON';
            script.type = 'application/json';
            script.textContent = JSON.stringify('/static/leaflet/images/reset-view.png');
            document.body.appendChild(script);
            try {
                new L.Control.ResetView(L.latLngBounds([[1, 1], [3, 3]]));
                assert.equal(
                    L.Control.ResetView.ICON,
                    'url("/static/leaflet/images/reset-view.png")'
                );
            } finally {
                document.body.removeChild(script);
            }
        });

        it("should keep reset view icon paths already wrapped in url()", function() {
            var script = document.createElement('script');
            script.id = 'Control-ResetView-ICON';
            script.type = 'application/json';
            script.textContent = JSON.stringify('url(/static/custom/reset.png)');
            document.body.appendChild(script);
            try {
                new L.Control.ResetView(L.latLngBounds([[1, 1], [3, 3]]));
                assert.equal(
                    L.Control.ResetView.ICON,
                    'url(/static/custom/reset.png)'
                );
            } finally {
                document.body.removeChild(script);
            }
        });

    });


    describe('L.Map.DjangoMap', function() {

        it("should not fail with minimal options", function(done) {
            var map = new L.Map.DjangoMap('map', {djoptions: {layers: []}});
            map.remove();
            done();
        });

    });
});
